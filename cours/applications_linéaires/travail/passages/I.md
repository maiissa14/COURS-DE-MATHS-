# Dossier de la partie I

## Plan

I. Applications linéaires : définition et exemples
  A. Définition et premières propriétés
    1. Définition et vocabulaire
    2. Propriétés
    3. Caractérisations
    4. Méthodes
  B. Exemples
    1. Exemples de référence
    2. Dans R^n et K^n
    3. Transformations du plan et de l'espace
    4. Fonctions et suites
    5. Polynômes et matrices
    6. Applications non linéaires
II. Opérations et isomorphismes
III. Noyau, image et équations linéaires
IV. Applications linéaires et familles de vecteurs
V. Endomorphismes
VI. Projecteurs et symétries
VII. Formes linéaires et hyperplans

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps des scalaires (R ou C) | $\mathbb{K}$ | IK, K |
| global | espaces vectoriels de départ, d'arrivée, troisième espace | $E, F, G$ | |
| global | applications linéaires | $u, v, w$ | f, g (L2, L5, L8, L10, L14) |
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
| I | n fonctions composantes d'une application de R^p dans R^n | $u_1,\dots,u_n$ | f_1, …, f_n (L10) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | K désigne R ou C ; familles et bases finies, sauf dans R150 et R253 (base infinie, hors programme) |
| D2 | toutes | - | dimension, rang, matrice d'une application, noyau et image d'une matrice : autres chapitres, ne pas les utiliser, même dans une preuve ou une remarque. « Espace de dimension 1 » devient « droite vectorielle » |
| D3 | toutes | - | le chapitre Espaces vectoriels vient avant : sous-espaces, Vect, familles libres et génératrices, bases, supplémentaires et sous-espaces affines sont connus. X donne AX et l'inverse d'une matrice sont connus aussi |
| D4 | I | R1, R12, R22 | définition par les deux conditions u(x+y) et u(λx) (L1, L3, L10) ; la version de L2 et L8 avec deux scalaires est la caractérisation R12 ; celle de L10 par les équations dans R^n est la propriété R22 |
| D5 | I | R22, R23 | L10 l477-500 prouve ce résultat avec une matrice : refaire la preuve avec x = x_1e_1+…+x_pe_p, sans matrice |
| D6 | I | R29, R31, R33, R35, R37, R39, R41, R43, R44 | donner la formule en coordonnées, sans la matrice ; vecteurs écrits en ligne |
| D7 | I | R19 | L2 l38 utilise f avant de l'introduire : fixer u, puis e non nul, puis λ avec u(e) = λe |
| D9 | I | R4, R57, R58 | groupe et algèbre : notions hors programme, seulement dans ces trois notions |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ev-dim-finie-appli-3-p6-1.jpg | (x,y) et son symétrique (-x,y) par rapport à (Oy) | R30 |
| ev-dim-finie-appli-3-p6-2.jpg | (x,y) et son symétrique (x,-y) par rapport à (Ox) | R32 |
| ev-dim-finie-appli-3-p6-3.jpg | (x,y) et son symétrique (y,x) par rapport à la droite y = x en pointillés | R34 |
| ev-dim-finie-appli-3-p7-1.jpg | (x,y) et (λx,λy) alignés avec l'origine | R36 |
| ev-dim-finie-appli-3-p7-2.jpg | (x,y) à la distance r et d'angle α, son image (x',y') après rotation d'angle θ | R38 |
| ev-dim-finie-appli-3-p8-1.jpg | (x,y) et son projeté orthogonal (x,0) sur l'axe des abscisses | R40 |
| ev-dim-finie-appli-3-p9-1.jpg | (x,y,z) et son projeté orthogonal (x,y,0) sur le plan (Oxy) | R42 |

## Programme officiel (pour latex/attendus.tex)

## Programme PTSI (lignes 1382-1391)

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

## Programme PTSI (lignes 1490-1530)

```
C - Applications linéaires

                              C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Généralités

Application linéaire.
Opérations sur les applications linéaires : combinaison                  Espace vectoriel L (E , F ) des applications linéaires de E
linéaire, composition. Isomorphisme, réciproque.                         dans F .
                                                                         Bilinéarité de la composition.
Image directe et image réciproque d’un sous-espace par
une application linéaire.
Image d’une application linéaire.                                        Notation Im u.
Noyau d’une application linéaire.                                        Notation Ker u. Caractérisation de l’injectivité.
Si (x i )i 2I est une famille finie génératrice de E et
si u 2 L (E , F ), alors Im u = Vect (u(x i ))i 2I .
Application linéaire de rang fini.                                       Notation rg(u).
Le rang de v ± u est majoré par min(rg(u), rg(v)). Inva-
riance du rang par composition par un isomorphisme.

b) Endomorphismes

Identité, homothéties.                                                   Notations idE , id.
Opérations sur les endomorphismes : combinaison li-                      Notation u k pour u 2 L (E ) et k 2 N.
néaire, composition.
Projection ou projecteur, symétrie : définition géomé-                   On incite les étudiants à se représenter géométriquement
trique, caractérisation par p 2 = p, par s 2 = id.                       ces notions par des figures en dimension 2 et 3.
Automorphismes. Groupe linéaire.                                         Notation GL(E ). On vérifie les propriétés lui conférant
                                                                         une structure de groupe, mais la définition axiomatique
                                                                         des groupes est hors programme.
                                                                         Notation u k pour u 2 GL(E ) et k 2 Z.

c) Détermination d’une application linéaire lorsque E est de dimension finie

Si (e i )i 2I est une base de E et ( f i )i 2I une famille de            Caractérisation de l’injectivité, de la surjectivité, de la
vecteurs de F , alors il existe une unique application                   bijectivité de u.
u 2 L (E , F ) telle que, pour tout i 2 I , u(e i ) = f i .
Espaces vectoriels isomorphes, caractérisation par la di-
mension.
Pour une application linéaire entre deux espaces de
même dimension finie, équivalence entre injectivité, sur-
```

## Programme PTSI (lignes 1535-1545)

```
                                                                         dimension de Mn,p (K).
Si E 1 et E 2 sont des sous-espaces de E tels que E = E 1 © E 2 ,
si u 1 2 L (E 1 , F ), u 2 2 L (E 2 , F ), il existe une unique appli-
cation u 2 L (E , F ) coïncidant avec u 1 sur E 1 et avec u 2
sur E 2 .

d) Théorème du rang

Forme géométrique du théorème du rang : si u 2 L (E , F )
et si S est un supplémentaire de Ker u dans E , alors u
induit un isomorphisme de S sur Im u.
```

## Programme PT (lignes 303-313)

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
| L1:l24-1312 | K est R ou C ; E, F, G sont des K-espaces vectoriels |
| L3:l27-1392 | K est R ou C ; E, F, G sont des K-espaces vectoriels |
| L2:l1-459 | K est un corps quelconque dans la source ; ici K est R ou C |
| L8:l1-118 | E et F sont des K-espaces vectoriels |
| L10:l24-500 | les scalaires sont réels, les vecteurs sont des colonnes de R^n |
| L10:l555-1113 | K est un corps quelconque dans la source ; ici K est R ou C |

## Énoncés des autres parties (pour les renvois)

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
R194 Un projecteur est linéaire ; son image, son noyau et ses vec
R196 Un projecteur vérifie p∘p = p
R197 Projecteurs associés p et Id_E - p
R198 p + q = Id_E et p∘q = q∘p = 0 pour deux projecteurs associés
R201 Caractérisation des projecteurs par p linéaire et p∘p = p
R216 Relation s = 2p - Id_E
R220 Une symétrie est linéaire ; vecteurs invariants et vecteurs
R222 Une symétrie est un automorphisme et s^{-1} = s
R223 Caractérisation des symétries par s linéaire et s∘s = Id_E
R235 Règles de calcul sur P(u)
R238 Lemme de décomposition des noyaux
R247 Une forme linéaire est nulle ou surjective
R250 e_i^* donne la coordonnée d'indice i ; x est la somme des e_
R255 Base duale d'une base finie
R263 Un sous-espace est un hyperplan si et seulement s'il a une d
R265 Toute droite non incluse dans H est un supplémentaire de H
R270 Deux formes linéaires non nulles de même noyau sont proporti
R273 Avec une base finie, un hyperplan est décrit par une équatio

## Erreurs des sources déjà repérées

ERREUR | R18 | - | L1 p.4, L3 p.3 | pour tout x dans E, u(x) = λx | pour tout x dans K, u(x) = λx | u est définie sur K
ERREUR | R27 | - | L8 p.9 | deuxième ligne du calcul de f(λx+μy) avec une seule composante | garder les deux composantes | f est à valeurs dans R^2
ERREUR | R45 | - | L2 p.2 | la dérivation va de D(I,R) dans R^R | elle va de D(I,R) dans R^I | f' est définie sur I

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R1 | Application linéaire de E dans F | définition | L1:l30-36,L2:l10-16,L3:l33-39,L8:l4-10,L10:l555-569 | I.A.1 | mixte |
| R2 | Morphisme, endomorphisme, isomorphisme, automorphisme | définition | L1:l38-44,L2:l18,l22,L2:l100-104,L3:l41-47,L8:l12,L8:l22-26,L10:l663-669,L10:l1064-1068,L10:l1070 | I.A.1 | mixte |
| R3 | Ensembles L(E,F) et L(E) | définition | L1:l46-50,L2:l10-16,L2:l18,l22,L3:l49-53,L8:l14,L10:l571 | I.A.1 | mixte |
| R4 | Une application linéaire est un morphisme de groupes additifs | remarque | L2:l24,L3:l55 | I.A.1 | HP PT/PTSI |
| R5 | Images de 0_E et de -x | proposition + preuve | L1:l53-55,L1:l57-61,L3:l57-59,L10:l75-77,L10:l624-634 | I.A.2 | mixte |
| R6 | u(0_E) = 0_F avec le scalaire 0, u(-x) avec le scalaire -1 | preuve | L10:l624-634 | I.A.2 | autre preuve de R5 |
| R7 | Même notation 0 pour les deux vecteurs nuls | remarque | L1:l65,L3:l61,L10:l75-77 | I.A.2 | mixte |
| R8 | Image d'une combinaison linéaire finie | propriété | L1:l107-113,L3:l104-108,L10:l647-651 | I.A.2 | à compléter : récurrence sur le nombre de vecteurs |
| R9 | Restriction d'une application linéaire à un sous-espace vectoriel | propriété + preuve | L1:l115,L2:l26,L3:l110 | I.A.2 | garder L2 |
| R10 | Caractérisation avec un seul scalaire | proposition + preuve | L1:l67-73,L1:l75-89,L2:l28,L3:l64-70,L3:l72-86,L8:l143 | I.A.3 | garder L1 |
| R11 | Caractérisation avec un scalaire, en passant par u(0_E) = 0_F | preuve | L2:l28 | I.A.3 | autre preuve de R10 ; à compléter : u(0_E) = 0_F s'obtient en prenant λ = 1 et x = y = 0_E |
| R12 | Caractérisation avec deux scalaires | proposition + preuve | L1:l93-97,L3:l90-94,L10:l636-644,L10:l653-661 | I.A.3 | garder L10 |
| R13 | Montrer qu'une application est linéaire | méthode | L1:l103,L3:l100,L8:l135-141 | I.A.4 | garder L8 |
| R14 | Linéarité par les théorèmes d'opérations | méthode | L8:l123-133 | I.A.4 | garder L8 |
| R15 | Montrer qu'une application est un endomorphisme | méthode | L8:l167-171 | I.A.4 | garder L8 |
| R16 | Application nulle | exemple | L1:l122,L3:l112,L10:l99,L10:l612-616 | I.B.1 | mixte |
| R17 | Application identité | exemple | L1:l124,L3:l116,L10:l95-97,L10:l618-622 | I.B.1 | mixte |
| R18 | Applications linéaires de K dans K | exemple | L1:l126-134,L3:l118-128 | I.B.1 | garder L1 |
| R19 | Endomorphismes d'une droite vectorielle | exemple | L2:l36-38 | I.B.1 | à compléter : écrire E = Vect(e) avec e non nul, sans le mot dimension, et prendre u avant λ |
| R20 | X donne AX pour une matrice A fixée | exemple | L1:l144-150,L2:l75-77,L10:l602-610 | I.B.1 | mixte |
| R21 | Application de R^p dans R^n construite avec n fonctions | définition | L10:l24-48 | I.B.2 | garder L10 |
| R22 | Forme générale des applications linéaires de R^p dans R^n | propriété | L10:l50-58,L10:l408-418 | I.B.2 | à compléter : preuve sans matrice, avec x = x_1 e_1 + … + x_p e_p et la linéarité |
| R23 | Vecteurs de la base canonique de R^p | définition | L10:l420-428 | I.B.2 | garder L10 |
| R24 | Application linéaire de R^4 dans R^3 donnée par ses équations | exemple | L10:l81-93 | I.B.2 | garder L10 |
| R25 | Application (x, x+y, x-2y) de R^2 dans R^3 | exemple | L2:l40-46 | I.B.2 | garder L2 |
| R26 | Application (-2x, y+3z) de R^3 dans R^2 | exemple | L10:l574-594 | I.B.2 | garder L10 |
| R27 | Application (3x_1+x_2-x_3, x_1+x_2+x_3) de R^3 dans R^2 | exemple | L8:l145-165 | I.B.2 | à compléter : garder les deux composantes à chaque ligne du calcul |
| R28 | Échange des coordonnées dans K^2 | exemple | L1:l136-142,L3:l131-137 | I.B.2 | garder L1 |
| R29 | Réflexion du plan par rapport à (Oy) | exemple | L10:l101-115 | I.B.3 | garder L10 |
| R30 | Réflexion du plan par rapport à (Oy) | figure | L10:l118 | I.B.3 | garder L10 |
| R31 | Réflexion du plan par rapport à (Ox) | exemple | L10:l120-126 | I.B.3 | garder L10 |
| R32 | Réflexion du plan par rapport à (Ox) | figure | L10:l128 | I.B.3 | garder L10 |
| R33 | Réflexion du plan par rapport à la droite y = x | exemple | L10:l130-142 | I.B.3 | garder L10 |
| R34 | Réflexion du plan par rapport à la droite y = x | figure | L10:l144 | I.B.3 | garder L10 |
| R35 | Homothétie du plan de centre l'origine | exemple | L10:l147-159 | I.B.3 | garder L10 |
| R36 | Homothétie du plan de centre l'origine | figure | L10:l161 | I.B.3 | garder L10 |
| R37 | Rotation du plan d'angle θ autour de l'origine | exemple | L10:l173-175,l179-204 | I.B.3 | garder L10 |
| R38 | Rotation du plan d'angle θ autour de l'origine | figure | L10:l177 | I.B.3 | garder L10 |
| R39 | Projection orthogonale du plan sur (Ox) | exemple | L10:l206,l210-220 | I.B.3 | garder L10 |
| R40 | Projection orthogonale du plan sur (Ox) | figure | L10:l208 | I.B.3 | garder L10 |
| R41 | Projection orthogonale de l'espace sur (Oxy) | exemple | L10:l222-232 | I.B.3 | garder L10 |
| R42 | Projection orthogonale de l'espace sur (Oxy) | figure | L10:l235 | I.B.3 | garder L10 |
| R43 | Projections orthogonales de l'espace sur (Oxz) et (Oyz) | exemple | L10:l237-245 | I.B.3 | à compléter : écrire les images de (x, y, z) |
| R44 | Réflexions de l'espace par rapport aux plans de coordonnées | exemple | L10:l247-269 | I.B.3 | à compléter : écrire les images de (x, y, z) |
| R45 | Dérivation des fonctions | exemple | L1:l154-162,L2:l61-63,L3:l141-149,L10:l777-785 | I.B.4 | mixte |
| R46 | Intégration sur un segment | exemple | L1:l164,L3:l151-157 | I.B.4 | mixte |
| R47 | Fonction x donne l'intégrale de 0 à x de f | exemple | L10:l787-793 | I.B.4 | garder L10 |
| R48 | Évaluation d'une fonction en un point | exemple | L1:l168-178,L3:l161-171 | I.B.4 | garder L1 |
| R49 | Limite des suites convergentes | exemple | L1:l183-187,L3:l175-179 | I.B.4 | garder L1 |
| R50 | Espérance des variables aléatoires | exemple | L1:l189-191,L3:l181 | I.B.4 | garder L1 |
| R51 | Dérivation des polynômes | exemple | L1:l166,L2:l59,L3:l159 | I.B.5 | mixte |
| R52 | Évaluation d'un polynôme en un point | exemple | L1:l168-178,L2:l49-51,L3:l161-171 | I.B.5 | mixte |
| R53 | Composition à droite par un polynôme | exemple | L2:l55 | I.B.5 | à compléter : calcul de la linéarité |
| R54 | Multiplication par un polynôme | exemple | L2:l57,L10:l795-805 | I.B.5 | mixte |
| R55 | Transposition | exemple | L1:l181,L3:l173,L10:l807-820 | I.B.5 | mixte |
| R56 | Trace d'une matrice carrée | exemple | L10:l822-832 | I.B.5 | garder L10 |
| R57 | Morphisme d'algèbres | définition | L2:l30 | I.B.5 | HP PT/PTSI |
| R58 | Les évaluations de polynômes sont des morphismes d'algèbres | remarque | L2:l49-51,L2:l53 | I.B.5 | HP PT/PTSI |
| R59 | x+y+1 n'est pas linéaire | exemple | L2:l69-71 | I.B.6 | garder L2 |
| R60 | x²+y² n'est pas linéaire | exemple | L2:l73 | I.B.6 | garder L2 |
| R61 | x² n'est pas linéaire | exemple | L10:l596-600 | I.B.6 | garder L10 |
| R62 | Une translation de vecteur non nul n'est pas linéaire | exemple | L10:l163-171 | I.B.6 | garder L10 |

# Extraits des sources

## L1 p. 2, lignes 22-199
On étudie dans ce chapitre les applications entre espaces vectoriels qui respectent la structure d'espace vectoriel, c'est-à-dire qui sont « compatibles » avec les lois interne et externe.

Dans tout le chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, et $E$, $F$ et $G$ sont des $\mathbb{K}$ -espaces vectoriels.

### I Définition et propriétés

### 1 Définition et caractérisation

**Définition 1**

Une application $u:E\longrightarrow F$ est une application linéaire si :

$$
\left\{ \begin{array}{l l} \forall (x, y) \in E^{2} \quad u (x + y) = u (x) + u (y) \\ \forall \lambda \in \mathbb {K} \quad \forall x \in E \quad u (\lambda x) = \lambda u (x). \end{array} \right.
$$

Une telle application u est aussi appelée morphisme d'espaces vectoriels, et l'on parle :

- d'endomorphisme si E = F,

- d'isomorphisme si $u$ est bijective,

- d'automorphisme si $u$ est un endomorphisme bijectif.

Notation On note :

- $\mathcal{L}(E,F)$ l'ensemble des applications linéaires de $E$ dans $F$ ;

- $\mathcal{L}(E)$ l'ensemble des endomorphismes de $E$ (on a donc $\mathcal{L}(E) = \mathcal{L}(E, E)$ ).

<!-- p. 3 -->
**Proposition 1**

Si $u$ est une application linéaire de $E$ dans $F$, alors $u(0_E) = 0_F$.

Démonstration. Par définition, si $u$ est une application linéaire de $E$ dans $F$, on a :

$$
u (0_{E}) = u (0_{E} + 0_{E}) = u (0_{E}) + u (0_{E}) = 2 u (0_{E}) \quad \text { donc } \quad u (0_{E}) = 0_{F}.
$$

Remarque La plupart du temps, on note de la même façon les vecteurs nuls $0_E$ et $0_F$, et le résultat précédent s'écrit alors simplement $u(0) = 0$.

**Proposition 2**

Une application $u:E\longrightarrow F$ est une application linéaire si, et seulement si :

$$
\forall (x, y) \in E^{2} \quad \forall \lambda \in \mathbb {K} \quad u (\lambda x + y) = \lambda u (x) + u (y).
$$

Démonstration. Le sens direct est immédiat. Prouvons le sens réciproque. Supposons :

$$
\forall (x, y) \in E^{2} \quad \forall \lambda \in \mathbb {K} \quad u (\lambda x + y) = \lambda u (x) + u (y).
$$

- En prenant le scalaire $\lambda = 1$, on obtient $\forall (x,y) \in E^2$ $u(x + y) = u(x) + u(y)$.

- De plus, pour $x \in E$ et $\lambda \in \mathbb{K}$, on a :

$$
u (\lambda x) = u \big ((\lambda - 1) x + x \big) = (\lambda - 1) u (x) + u (x) = \lambda u (x).
$$

Ainsi, u est linéaire.

Exo 22.1

Remarque On utilise également la caractérisation suivante, plus symétrique :

$$
\forall (x, y) \in E^{2} \quad \forall (\lambda , \mu) \in \mathbb {K}^{2} \quad u (\lambda x + \mu y) = \lambda u (x) + \mu u (y).
$$

Exo 22.2

Exo 22.3

Point méthode Dans la très grande majorité des cas, pour montrer qu'une application est linéaire, on utilisera la caractérisation de la proposition 2 ou celle de la remarque ci-dessus.

### Remarques

- Si $u \in \mathcal{L}(E, F)$, alors une récurrence immédiate montre que, pour tout $n \in \mathbb{N}^*$, pour tout $(x_1, \ldots, x_n) \in E^n$ et pour tout $(\lambda_1, \ldots, \lambda_n) \in \mathbb{K}^n$, on a :

$$
u \left(\sum_{i = 1}^{n} \lambda_{i} x_{i}\right) = \sum_{i = 1}^{n} \lambda_{i} u (x_{i}).
$$

Autrement dit, l'image d'une combinaison linéaire par une application linéaire est la combinaison linéaire des images.

- La restriction d'une application linéaire à un sous-espace vectoriel est une application linéaire.

<!-- p. 4 -->
### Chapitre 22. Applications linéaires

Ex. 1. L'application nulle de E dans F est une application linéaire.

Ex. 2. L'application identité $\mathrm{Id}_E$ est un endomorphisme qui, de plus, est bijectif : $\mathrm{Id}_E$ est donc un automorphisme de $E$.

Ex. 3. Déterminons les applications linéaires de $\mathbb{K}$ dans $\mathbb{K}$. Si $u \in \mathcal{L}(\mathbb{K})$ alors :

$$
\forall x \in \mathbb {K} \quad u (x) = u (x 1) = x u (1).
$$

Par conséquent, si l'on pose $\lambda = u(1)$, on a : $\forall x \in E \quad u(x) = \lambda x$. Réciproquement, on vérifie aisément que, pour tout $\lambda \in \mathbb{K}$, l'application $\mathbb{K} \longrightarrow \mathbb{K}$ est linéaire.

$x \longmapsto \lambda x$

Ex. 4. L'application s : $\mathbb{K}^{2}$ $\longrightarrow$ $\mathbb{K}^{2}$ est linéaire. $(x,y)$ $\longmapsto$ $(y,x)$

En effet, étant donné $\lambda\in\mathbb{K}$ et $\left((x_{1},y_{1}),(x_{2},y_{2})\right)\in\left(\mathbb{K}^{2}\right)^{2}$, on a :

$$
\begin{array}{r l} & {s \big (\lambda (x_{1}, y_{1}) + (x_{2}, y_{2}) \big) = s \big (\lambda x_{1} + x_{2}, \lambda y_{1} + y_{2} \big) = (\lambda y_{1} + y_{2}, \lambda x_{1} + x_{2})} \\ & {\qquad \qquad \qquad \qquad \qquad \qquad = \lambda (y_{1}, x_{1}) + (y_{2}, x_{2}) = \lambda s (x_{1}, y_{1}) + s (x_{2}, y_{2}).} \end{array}
$$

Ex. 5. Pour $A \in \mathcal{M}_{n,p}(\mathbb{K})$, les propriétés du produit matriciel (cf. page 669) assurent que :

$$
\begin{array}{r c l} \mathcal {M}_{p, 1} (\mathbb {K}) & \longrightarrow & \mathcal {M}_{n, 1} (\mathbb {K}) \\ X & \longmapsto & A X \end{array}
$$

est une application linéaire.

Bon nombre de propriétés établies dans les chapitres précédents peuvent se traduire en termes de linéarité.

Ex. 6. La dérivation $f \mapsto f'$ permet de définir :

- une application linéaire de $\mathcal{C}^{1}(\mathbb{R},\mathbb{K})$ dans $\mathcal{C}^{0}(\mathbb{R},\mathbb{K})$,

- un endomorphisme de $\mathcal{C}^{\infty}(\mathbb{R},\mathbb{K})$.

Ex. 7. L'intégration sur un segment $[a, b]$ : $\mathcal{C}([a, b], \mathbb{K}) \longrightarrow \mathbb{K}$ est linéaire. $f \longmapsto \int_{a}^{b} f(t) \, \mathrm{d}t$

Ex. 8. La dérivation polynomiale $\mathbb{K}[X]\longrightarrow\mathbb{K}[X]$ est un endomorphisme de $\mathbb{K}[X]$. $P\longmapsto P'$

Ex. 9. Linéarité de l'évaluation en un point.

- Pour $a \in \mathbb{K}$, l'application $\mathbb{K}[X] \longrightarrow \mathbb{K}$ est linéaire. $P \longmapsto P(a)$

- Soit $\Omega$ un ensemble non vide et $E$ un $\mathbb{K}$ -espace vectoriel.

Pour $a \in \Omega$, l'application : $E^{\Omega} \longrightarrow E$ est linéaire.

$$
f \quad \longmapsto \quad f (a)
$$

<!-- p. 5 -->
Ex. 10. La transposition $\mathcal{M}_{n,p}(\mathbb{K}) \longrightarrow \mathcal{M}_{p,n}(\mathbb{K})$ est linéaire. $M \longmapsto M^{T}$

Ex. 11. Par théorème d'opérations sur les suites, l'ensemble $F$ des suites convergentes est un sous-espace vectoriel de $\mathbb{IK}^{\mathbb{N}}$ et l'application $F \longrightarrow \mathbb{IK}$ est linéaire.

$$
u \quad \longmapsto \quad \lim u
$$

Ex. 12. On verra au chapitre 27 que l'espérance est une application linéaire définie sur l'espace vectoriel des variables aléatoires réelles définies sur un univers fini non vide, à valeurs dans IR.

**Ex. 12.** On verra au chapitre 27 que l'espérance est une application linéaire définie sur l'espace vectoriel des variables aléatoires réelles définies sur un univers fini non vide, à valeurs dans $\mathbb{R}$.

### 2 Opérations sur les applications linéaires

**Proposition 3**

L'ensemble $\mathcal{L}(E,F)$ muni des lois usuelles est un $\mathbb{K}$ -espace vectoriel.

Démonstration page 800

## L2 p. 1, lignes 2-85
## APPLICATIONS LINÉAIRES

Dans ce chapitre, K est un corps quelconque — sauf dans le paragraphe sur les symétries — mais en pratique, nous travaillerons essentiellement avec les corps R et C.

### 1 APPLICATIONS LINÉAIRES, ÉQUATIONS LINÉAIRES

### 1.1 DÉFINITION ET PREMIERS EXEMPLES

Définition (Application linéaire) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels. On appelle application linéaire de $E$ dans $F$ toute application $f: E \longrightarrow F$ qui préserve les combinaisons linéaires :

$$
\forall x, y \in E, \quad \forall \lambda , \mu \in \mathbb {K}, \quad f (\lambda x + \mu y) = \lambda f (x) + \mu f (y).
$$

L'ensemble des applications linéaires de E dans F est noté $\mathcal{L}(E,F)$.

Si $E=F$, on dit plutôt que $f$ est un endomorphisme (linéaire) de $E$. L'ensemble des endomorphismes (linéaires) de $E$ est noté $\mathcal{L}(E)$.

Si $F = \mathbb{K}$, on dit plutôt que $f$ est une forme linéaire de $E$.

Quand on parle d'endomorphisme d'un espace vectoriel sans autre précision, il est toujours sous-entendu qu'il s'agit d'un endomorphisme linéaire.

Toute application linéaire $f \in \mathcal{L}(E, F)$ est un morphisme de groupes additifs, donc : $f(0_E) = 0_F$.

Ensuite, si $A$ est un sous-espace vectoriel de $E$, l'application restreinte $f|_{A}$ est elle aussi linéaire. En effet, s'il est vrai que $f(\lambda x + \mu y) = \lambda f(x) + \mu f(y)$ pour tous $x, y \in E$ et $\lambda, \mu \in \mathbb{K}$, c'est a fortiori vrai pour tous $x, y \in A$.

Enfin, pour vérifier que $f$ est linéaire, il est suffisant de vérifier que $f(\lambda x + y) = \lambda f(x) + f(y)$ pour tous $x, y \in E$ et $\lambda \in \mathbb{K}$ — un seul scalaire, donc. Dans ce cas, en effet: $f(\lambda x) = f(\lambda x + 0_E) = \lambda f(x) + f(0_E) = \lambda f(x) + 0_F = \lambda f(x)$ pour tous $x, y \in E$ et $\lambda, \mu \in \mathbb{K}$, donc $f(\lambda x + \mu y) = f(\lambda x) + f(\mu y) = \lambda f(x) + \mu f(y)$.

Définition (Morphisme d'algèbres) Soient $A$ et $B$ deux $\mathbb{K}$ -algèbres. On appelle morphisme d'algèbres de $A$ dans $B$ toute application $f: A \longrightarrow B$ qui est à la fois un morphisme d'anneaux et linéaire.

Définition (Homothétie) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $\lambda \in \mathbb{K}$. L'application $\lambda \operatorname{Id}_E$ est un endomorphisme de $E$ appelé l'homothétie de $E$ de rapport $\lambda$. En particulier, $\operatorname{Id}_E \in \mathcal{L}(E)$.

Démonstration Pour tous $x, y \in E$ et $\alpha \in \mathbb{K}$ : $(\lambda \operatorname{Id}_E)(\alpha x + y) = \lambda (\alpha x + y) = \alpha (\lambda \operatorname{Id}_E)(x) + (\lambda \operatorname{Id}_E)(y)$.

Exemple Pour tout K-espace vectoriel E de dimension 1, $\mathcal{L}(E)$ est l'ensemble des homothéties $\lambda$ $Id_{E}$, $\lambda$ décrivant K. En particulier, les endomorphismes du R-espace vectoriel R sont exactement les fonctions qu'on appelait linéaires au lycée!

Démonstration Fixons $e \in E$ non nul. Par hypothèse, $E = \operatorname{Vect}(e)$. En particulier, $f(e) = \lambda e$ pour un certain $\lambda \in \mathbb{K}$. À présent, soit $f \in \mathcal{L}(E)$. Pour tout $x \in E$, $x = ae$ pour un certain $a \in \mathbb{K}$, donc $f(x) = af(e) = \lambda ae = \lambda x$, ce qui montre bien que $f = \lambda \operatorname{Id}_E$.

Exemple L'application $(x,y)\stackrel{f}{\longmapsto}(x,x+y,x-2y)$ est linéaire de $R^{2}$ dans $R^{3}$.

Démonstration Pour tous $(x, y)$, $(x', y') \in \mathbb{R}^{2}$ et $\lambda \in R$ :

$$
\begin{array}{r l} & f \big (\lambda (x, y) + (x^{\prime}, y^{\prime}) \big) = f (\lambda x + x^{\prime}, \lambda y + y^{\prime}) = \big (\lambda x + x^{\prime}, (\lambda x + x^{\prime}) + (\lambda y + y^{\prime}), (\lambda x + x^{\prime} - (2 \lambda y + 2 y^{\prime}) \big) \\ & \qquad = \lambda (x, x + y, x - 2 y) + (x^{\prime}, x^{\prime} + y^{\prime}, x^{\prime} - 2 y^{\prime}) = \lambda f (x, y) + f (x^{\prime}, y^{\prime}). \end{array}
$$

<!-- p. 2 -->
Exemple

- Pour tout $x \in \mathbb{K}$, l'application $P \longmapsto P(x)$ d'évaluation en $x$ est un morphisme d'algèbres de $\mathbb{K}[X]$ dans $\mathbb{K}$. En tant qu'application linéaire, on peut aussi dire que $P \longmapsto P(x)$ est une FORME linéaire de $\mathbb{K}[X]$.

Plus généralement, pour toute $\mathbb{K}$ -algèbre $A$ et tout $a \in A$, l'application $P \longmapsto P(a)$ d'évaluation en $a$ est un morphisme d'algèbres de $\mathbb{K}[X]$ dans $A$.

En particulier, pour tout $Q \in \mathbb{K}[X]$, l'application $P \longmapsto P \circ Q$ de composition à DROITE par $Q$ est un endomorphisme de $\mathbb{K}[X]$. Au cas où vous ne l'auriez pas remarqué, $P \circ Q$ n'est jamais que l'évaluation du polynôme $P$ en $Q$ dans la $\mathbb{K}$ -algèbre $\mathbb{K}[X]$.

- Pour tout $A \in \mathbb{K}[X]$, l'application $P \longmapsto AP$ de multiplication par $A$ est un endomorphisme de $\mathbb{K}[X]$.

- L'application $P \longmapsto P'$ de dérivation est un endomorphisme de $\mathbb{K}[X]$.

Exemple

- Pour tout intervalle $I$, l'application $f \longmapsto f'$ est linéaire de $\mathcal{D}(I, \mathbb{R})$ dans $\mathbb{R}^{\mathbb{R}}$ ou de $\mathcal{C}^{1}(I, \mathbb{R})$ dans $\mathcal{C}(I, \mathbb{R})$. Comme elle envoie $\mathcal{C}^{\infty}(I, \mathbb{R})$ dans lui-même, c'est également un endomorphisme de $\mathcal{C}^{\infty}(I, \mathbb{R})$.

- L'application $f \longmapsto \int_{0}^{1} f$ est une forme linéaire de $\mathcal{C}([0,1],\mathbb{R})$.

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

## L2 p. 2, lignes 92-112
Exemple

- Les formes coordonnées de $\mathbb{R}^n$ pour sa base canonique sont, dans cet ordre, les applications $(x_1,\ldots ,x_n)\longmapsto x_1$, $(x_{1},\ldots ,x_{n})\longmapsto x_{2},\ldots ,(x_{1},\ldots ,x_{n})\longmapsto x_{n}$.

- Les formes coordonnées de $\mathbb{R}_n[X]$ pour sa base canonique sont, dans cet ordre, les applications $P \longmapsto a_0$, $P \longmapsto a_1$, ..., $P \longmapsto a_n$ si on note $a_0, \ldots, a_n$ les coefficients de $P: P = a_nX^n + \ldots + a_1X + a_0$.

<!-- p. 3 -->
Définition (Isomorphisme, espaces vectoriels isomorphes) Soient E et F deux K-espaces vectoriels.

- Isomorphisme linéaire : On appelle isomorphisme (linéaire) de E sur F toute application linéaire bijective de E sur F.

Si $E = F$, on parle plutôt d'automorphisme (linéaire) de $E$. L'ensemble des automorphismes de $E$ est noté $\mathrm{GL}(E)$ et appelé le groupe linéaire de $E$.

- Espaces vectoriels isomorphes : On dit que $F$ est isomorphe à $E$ (en tant qu'espace vectoriel) s'il existe un isomorphisme (linéaire) de $E$ sur $F$.

Le fait que deux espaces vectoriels soient isomorphes signifie qu'à défaut d'être identiques au sens propre, ils le sont d'un point de vue vectoriel. Tout isomorphisme entre eux est comme un dictionnaire parfait pour passer de l'un à l'autre. Toute propriété vectorielle — i.e. que l'on peut exprimer en termes de combinaisons linéaires — de l'un des espaces a son analogue dans l'autre espace. Nous verrons bientôt que les isomorphismes préservent la dimension.

L'application linéaire $(a, b, c) \stackrel{\varphi}{\longrightarrow} a + bX + cX^2$ est par exemple un isomorphisme de $\mathbb{R}^3$ dans $\mathbb{R}_2[X]$. Cet isomorphisme « géométrise » $\mathbb{R}_2[X]$ en en faisant une sorte de copie parfaite de $\mathbb{R}^3$. La coplanarité des vecteurs $(0, 1, 0)$, $(0, 0, 1)$ et $\left(0, 1, \frac{1}{2}\right)$ se traduit dans $\mathbb{R}_2[X]$ par celle des vecteurs $X$, $X^2$ et $X + \frac{X^2}{2}$.

![Figure](figures/appli-5-p3-1.jpg)

## L3 p. 2, lignes 25-189
On étudie dans ce chapitre les applications entre espaces vectoriels qui respectent la structure d'espace vectoriel, c'est-à-dire qui sont « compatibles » avec les lois interne et externe.

Dans tout le chapitre, $\mathbb{K}$ désigne le corps $\mathbb{R}$ ou $\mathbb{C}$ et $E$, $F$ et $G$ sont des $\mathbb{K}$ -espaces vectoriels.

### I Définition et propriétés

### 1 Définition et caractérisation

**Définition 1**

Une application $u:E\longrightarrow F$ est une application linéaire si :

$$
\left\{ \begin{array}{l l} \forall (x, y) \in E^{2} \quad u (x + y) = u (x) + u (y) \\ \forall \lambda \in \mathbb {K} \quad \forall x \in E \quad u (\lambda x) = \lambda u (x). \end{array} \right.
$$

Une telle application u est aussi appelée morphisme d'espaces vectoriels, et l'on parle :

- d'endomorphisme si E = F,

- d'isomorphisme si u est bijective,

- d'automorphisme si $u$ est un endomorphisme bijectif.

Notation On note :

- $\mathcal{L}(E,F)$ l'ensemble des applications linéaires de $E$ dans $F$ ;

- $\mathcal{L}(E) = \mathcal{L}(E, E)$ l'ensemble des endomorphismes de $E$.

Remarque Une application linéaire est en particulier un morphisme de groupe entre $(E,+)$ et $(F,+)$. Cela donne en particulier :

**Proposition 1**

Si $u$ est une application linéaire de $E$ dans $F$, alors $u(0_E) = 0_F$.

Remarque La plupart du temps, on note de la même façon les vecteurs nuls $0_E$ et $0_F$, et le résultat précédent s'écrit alors simplement $u(0) = 0$.

<!-- p. 3 -->
**Proposition 2**

Une application $u:E\longrightarrow F$ est une application linéaire si, et seulement si :

$$
\forall (x, y) \in E^{2} \quad \forall \lambda \in \mathbb {K} \quad u (\lambda x + y) = \lambda u (x) + u (y).
$$

Démonstration. Le sens direct est immédiat. Prouvons le sens réciproque. Supposons :

$$
\forall (x, y) \in E^{2} \quad \forall \lambda \in \mathbb {K} \quad u (\lambda x + y) = \lambda u (x) + u (y).
$$

- En prenant le scalaire $\lambda = 1$, on obtient $\forall (x,y) \in E^2$ $u(x + y) = u(x) + u(y)$.

- De plus, pour $x \in E$ et $\lambda \in \mathbb{K}$, on a :

$$
u (\lambda x) = u \big ((\lambda - 1) x + x \big) = (\lambda - 1) u (x) + u (x) = \lambda u (x).
$$

Ainsi, u est linéaire.

Exo 23.1

Remarque On utilise également la caractérisation suivante, plus symétrique :

$$
\forall (x, y) \in E^{2} \quad \forall (\lambda , \mu) \in \mathbb {K}^{2} \quad u (\lambda x + \mu y) = \lambda u (x) + \mu u (y).
$$

Exo 23.2

Exo 23.3

Point méthode Dans la très grande majorité des cas, pour montrer qu'une application est linéaire, on utilisera la caractérisation de la proposition 2 ou celle de la remarque ci-dessus.

### Remarques

- L'image, par une application linéaire, d'une combinaison linéaire est la combinaison linéaire des images. Plus précisément, si $u \in \mathcal{L}(E, F)$, alors une récurrence immédiate montre que, pour tout $n \in \mathbb{N}^*$, pour tout $(x_1, \ldots, x_n) \in E^n$ et pour tout $(\lambda_1, \ldots, \lambda_n) \in \mathbb{K}^n$, on a :

$$
u \left(\sum_{i = 1}^{n} \lambda_{i} x_{i}\right) = \sum_{i = 1}^{n} \lambda_{i} u (x_{i}).
$$

- La restriction d'une application linéaire à un sous-espace vectoriel est une application linéaire.

Ex. 1. L'application nulle de E dans F est une application linéaire.

Ex. 2. L'application identité $\mathrm{Id}_E$ est une application linéaire, qui, de plus, est bijective : $\mathrm{Id}_E$ est donc un automorphisme de $E$.

Ex. 3. Déterminons les applications linéaires de $\mathbb{K}$ dans $\mathbb{K}$. Si $u \in \mathcal{L}(\mathbb{K})$ alors :

$$
\forall x \in \mathbb {K} \quad u (x) = u (x 1) = x u (1).
$$

Par conséquent, si l'on pose $\lambda = u(1)$, on a : $\forall x \in E$ $u(x) = \lambda x$. Réciproquement, on vérifie aisément que pour tout $\lambda \in \mathbb{K}$, l'application $s: \mathbb{K} \longrightarrow \mathbb{K}$ est linéaire.

$$
x \quad \longmapsto \quad \lambda x
$$

<!-- p. 4 -->
Ex. 4. L'application s : $\mathbb{K}^{2}\longrightarrow\mathbb{K}^{2}$ est linéaire. $(x,y)\longmapsto(y,x)$

En effet, étant donné $\lambda\in\mathbb{K}$ et $\left((x_{1},y_{1}),(x_{2},y_{2})\right)\in\left(\mathbb{K}^{2}\right)^{2}$, on a :

$$
\begin{array}{r l} & {s \big (\lambda (x_{1}, y_{1}) + (x_{2}, y_{2}) \big) = s \big (\lambda x_{1} + x_{2}, \lambda y_{1} + y_{2} \big)} \\ & {\qquad = \big (\lambda y_{1} + y_{2}, \lambda x_{1} + x_{2} \big)} \\ & {\qquad = \lambda (y_{1}, x_{1}) + (y_{2}, x_{2})} \\ & {\qquad = \lambda s (x_{1}, y_{1}) + s (x_{2}, y_{2}).} \end{array}
$$

Bon nombre de propriétés établies dans les chapitres précédents peuvent se traduire en termes de linéarité.

Ex. 5. La dérivation $f \mapsto f'$ permet de définir :

- une application linéaire de $\mathcal{C}^{1}(\mathbb{R},\mathbb{K})$ dans $\mathcal{C}^{0}(\mathbb{R},\mathbb{K})$,

- un endomorphisme de $\mathcal{C}^{\infty}(\mathbb{R},\mathbb{K})$.

Ex. 6. L'intégration sur un segment $[a, b]$ : $\mathcal{CM}([a, b], \mathbb{K}) \longrightarrow \mathbb{K}$

$$
f \longmapsto \int_{a}^{b} f (t) \mathrm{d} t
$$

est une application linéaire de $\mathcal{CM}([a,b],\mathbb{K})$ dans $\mathbb{K}$.

Ex. 7. La dérivation polynomiale $\mathbb{K}[X] \longrightarrow \mathbb{K}[X]$ est un endomorphisme de $\mathbb{K}[X]$.

Ex. 8. Linéarité de l'évaluation en un point.

- Pour $a \in \mathbb{K}$, l'application $\mathbb{K}[X] \longrightarrow \mathbb{K}$ est linéaire. $P \longmapsto P(a)$

- Étant donné $\Omega$ un ensemble, $E$ un $\mathbb{K}$ -espace vectoriel et $a$ un élément de $\Omega$, l'application :

$$
\begin{array}{r c l} E^{\Omega} & \longrightarrow & E \\ f & \longmapsto & f (a) \end{array}
$$

est linéaire.

Ex. 9. La transposition $\mathcal{M}_{n,p}(\mathbb{K}) \longrightarrow \mathcal{M}_{p,n}(\mathbb{K})$ est linéaire. $M \longmapsto M^{T}$

Ex. 10. Par théorème d'opérations sur les suites, l'ensemble $F$ des suites convergentes est sous-espace vectoriel de $\mathbb{IK}^{\mathbb{N}}$ et l'application $F \longrightarrow \mathbb{IK}$ est linéaire.

$$
u \longmapsto \lim u
$$

Ex. 11. On verra au chapitre 29 que l'ensemble des variables aléatoires réelles définies sur un univers fini est un IR-espace vectoriel. L'espérance est alors une application linéaire de cet espace vectoriel vers IR.

<!-- p. 5 -->
### 2 Opérations sur les applications linéaires

**Proposition 3**

## L8 p. 4, lignes 1-34
<!-- p. 4 -->
### Applications linéaires

Généralités sur les applications linéaires et les endomorphismes

Définition : Soit E, F des K-espaces vectoriels. Une application f : E → F est dite linéaire si

$$
\forall (x, y) \in E^{2}, \forall (\lambda , \mu) \in \mathbb {K}^{2}, f (\lambda \cdot x + \mu \cdot y) = \lambda \cdot f (x) + \mu \cdot f (y).
$$

Lorsque $E = F$, on dit qu'une application linéaire $f: E \to E$ est un endomorphisme.

Notation : $\mathcal{L}(E,F)$ désigne l'ensemble des applications linéaires de $E$ vers $F$, $\mathcal{L}(E)=\mathcal{L}(E,E)$ est l'ensemble des endomorphismes de $E$.

Théorème 17.11.— Opérations algébriques sur les applications linéaires

- Toute combinaison linéaire d'applications linéaires de $E$ vers $F$ est elle-même linéaire.

- Toute composée d'applications linéaires est linéaire.

Isomorphismes d'espaces vectoriels

Définition : Soit E et F des K-espaces vectoriels. On appelle isomorphisme de E sur F toute application linéaire et bijective f de E sur F.

Lorsque $E = F$, on dit qu'un endomorphisme bijectif $f: E \to E$ est appelé un automorphisme.

Proposition 17.12.— Isomorphisme réciproque —. Soit $f$ un isomorphisme de $E$ sur $F$. Alors

$f^{-1}$ est un isomorphisme de $F$ sur $E$, appelé isomorphisme réciproque de $f$.

Définition : Soit E un espace vectoriel. L'ensemble des automorphismes de E est appelé le groupe linéaire de E. On le note GL(E).

Image et noyau d'une application linéaire

## L8 p. 5, lignes 115-179
$f$ est une symétrie si et seulement si $f^2 = id_E$

L'application $f$ est alors la symétrie de $E$ par rapport à $F = \operatorname{Ker}(f - id_E)$ et parallèlement à $G = \operatorname{Ker}(f + id_E)$.

<!-- p. 9 -->
### Applications linéaires

### Reconnaître une application linéaire

Pour montrer qu'une application $f: E \to F$ entre $\mathbb{K}$ -espaces vectoriels est linéaire, on peut parfois utiliser les théorèmes d'opérations :

- $f$ est-elle construite comme combinaisons linéaires d'applications linéaires?

- $f$ est-elle composée d'applications linéaires?

- $f$ est-elle la fonction réciproque d'un isomorphisme?

En ces cas, un théorème du cours permet de conclure, mais en règle générale, on montre que $f$ est linéaire directement à partir de la définition. Elle est souvent très simple à mettre en œuvre :

Méthode 17.6.— Comment montrer qu'une application est linéaire

Soit $f: E \to F$ une application entre $\mathbb{K}$-espaces vectoriels. Pour démontrer que $f$ est linéaire, on montre que $f$ préserve les combinaisons linéaires:

① Soit $(x, y) \in E^{2}$, $(\lambda, \mu) \in \mathbb{K}^{2}$.

② On montre que $f(\lambda \cdot x + \mu \cdot y) = \lambda \cdot f(x) + \mu \cdot f(y)$.

Remarque : pour vérifier que $f$ préserve les combinaisons linéaires, on peut également montrer que pour tout couple $(x,x')$ d'éléments de $E$ et pour tout scalaire $\lambda\in\mathbb{K}$, $f(\lambda\cdot x+x')=\lambda f(x)+f(x')$. Mise en œuvre : exercice 17.8 et exercice 17.9.

Exemple : soit $f: \mathbb{R}^{3} \to \mathbb{R}^{2}$ l'application définie par :

$$
\forall (x_{1}, x_{2}, x_{3}) \in \mathbb {R}^{3}, \quad f (x_{1}, x_{2}, x_{3}) = \left(3 x_{1} + x_{2} - x_{3}; x_{1} + x_{2} + x_{3}\right)
$$

Montrons que f est linéaire.

Soit $x = (x_{1}, x_{2}, x_{3}), y = (y_{1}, y_{2}, y_{3})$ deux vecteurs de $\mathbb{R}^{3}$ et $(\lambda, \mu) \in \mathbb{R}^{2}$ un couple de scalaires.

$$
\lambda \cdot x + \mu \cdot y = (\lambda x_{1} + \mu y_{1}, \lambda x_{2} + \mu y_{2}, \lambda x_{3} + \mu y_{3})
$$

Notons tout d'abord que $\lambda\cdot x+\mu\cdot y=(\lambda x_1+\mu y_1,\lambda x_2+\mu y_2,\lambda x_3+\mu y_3)$. Par suite,

$$
\begin{array}{r l} f (\lambda \cdot x + \mu \cdot y) & = (3 (\lambda x_{1} + \mu y_{1}) + (\lambda x_{2} + \mu y_{2}) - (\lambda x_{3} + \mu y_{3}), (\lambda x_{1} + \mu y_{1}) + (\lambda x_{2} + \mu y_{2}) + (\lambda x_{3} + \mu y_{3})) \\ & = (3 \lambda x_{1} + \lambda x_{2} - \lambda x_{3}) + (3 \mu y_{1} + \mu y_{2} - \mu y_{3}) \\ & = \lambda \cdot (3 x_{1} + x_{2} - x_{3}; x_{1} + x_{2} + x_{3}) + \mu (3 y_{1} + y_{2} - y_{3}; y_{1} + y_{2} + y_{3}) \\ & = \lambda \cdot f (x) + \mu \cdot f (y). \end{array}
$$

Ceci étant vrai pour tout $(x,y)\in\mathbb{R}^{3}\times\mathbb{R}^{3}$ et tout $(\lambda,\mu)\in\mathbb{R}^{2}$, on a bien établi que $f:\mathbb{R}^{3}\to\mathbb{R}^{2}$ est linéaire.

Remarque : très souvent, on demande de démontrer qu'une application $f: E \to E$ est un endomorphisme de $E$. Il s'agit alors de

① Vérifier que f est bien définie de E dans lui-même, c'est-à-dire que pour tout vecteur x de E, $f(x)$ appartient aussi à E.

② Vérifier que $f: E \to E$ est linéaire comme ci-dessus.

### Image et noyau d'une application linéaire

Avec l'introduction au prochain chapitre des concepts de base d'un espace vectoriel et de dimension d'un espace vectoriel, nous aurons d'autres méthodes qui permettent de déterminer l'image et le noyau d'une application linéaire. Ici encore, nous appliquons simplement les définitions.

<!-- p. 10 -->
Méthode 17.7.— Comment déterminer le noyau d'une application linéaire
Soit $f \in \mathcal{L}(E, F)$ une application linéaire. Un vecteur $x \in E$ appartient à Ker $f$ si et seulement si $x$ est solution de l'équation vectorielle :

## L10 p. 4, lignes 16-277
1. Faire un dessin pour chacune des 8 propriétés qui font de $\mathbb{R}^2$ un espace vectoriel.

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

## L10 p. 12, lignes 400-436
(iii) Pour tout second membre Y, le système linéaire AX = Y a une unique solution X.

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

## L10 p. 34, lignes 547-677
(b) Calculer $F \cap G$ et montrer que $F + G = \mathbb{R}^3$. Que conclure?

3. Soient $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$, $C = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $D = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$ des matrices de $M_2(\mathbb{R})$.

(a) Quel est l'espace vectoriel $F$ engendré par $A$ et $B$ ? Idem avec $G$ engendré par $C$ et $D$.

(b) Calculer $F \cap G$. Montrer que $F + G = M_2(\mathbb{R})$. Conclure.

### 6. Application linéaire (début)

### 6.1. Définition

Nous avons déjà rencontré la notion d'application linéaire dans le cas $f: \mathbb{R}^{p} \longrightarrow \mathbb{R}^{n}$ (voir le chapitre « L'espace vectoriel $\mathbb{R}^{n}$ »). Cette notion se généralise à des espaces vectoriels quelconques.

Définition 6.

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels. Une application $f$ de $E$ dans $F$ est une application linéaire si elle satisfait aux deux conditions suivantes :

1. $f(u + v) = f(u) + f(v)$, pour tous $u, v \in E$ ;

2. $f(\lambda \cdot u) = \lambda \cdot f(u)$, pour tout $u \in E$ et tout $\lambda \in \mathbb{K}$.

Autrement dit : une application est linéaire si elle « respecte » les deux lois d'un espace vectoriel.

Notation. L'ensemble des applications linéaires de $E$ dans $F$ est noté $\mathcal{L}(E,F)$.

<!-- p. 35 -->
### 6.2. Premiers exemples

Exemple 23.

L'application f définie par

$$
\begin{array}{r c l} f: & \mathbb {R}^{3} & \to \\ (x, y, z) & \mapsto & (-2 x, y + 3 z) \end{array}
$$

est une application linéaire. En effet, soient $u = (x, y, z)$ et $v = (x', y', z')$ deux éléments de $\mathbb{R}^3$ et $\lambda$ un réel.

$$
\begin{array}{r c l} {f (u + v)} & = & {f (x + x^{\prime}, y + y^{\prime}, z + z^{\prime})} \\ & = & {\left(-2 (x + x^{\prime}), y + y^{\prime} + 3 (z + z^{\prime})\right)} \\ & = & {(-2 x, y + 3 z) + (-2 x^{\prime}, y^{\prime} + 3 z^{\prime})} \\ & = & {f (u) + f (v)} \end{array}
$$

et

$$
\begin{array}{r c l} f (\lambda \cdot u) & = & f (\lambda x, \lambda y, \lambda z) \\ & = & (-2 \lambda x, \lambda y + 3 \lambda z) \\ & = & \lambda \cdot (-2 x, y + 3 z) \\ & = & \lambda \cdot f (u) \end{array}
$$

Toutes les applications ne sont pas des applications linéaires!

Exemple 24.

Soit $f: \mathbb{R} \to \mathbb{R}$ l'application définie par $f(x) = x^2$. On a $f(1) = 1$ et $f(2) = 4$. Donc $f(2) \neq 2 \cdot f(1)$. Ce qui fait que l'on n'a pas l'égalité $f(\lambda x) = \lambda f(x)$ pour un certain choix de $\lambda, x$. Donc $f$ n'est pas linéaire. Notez que l'on n'a pas non plus $f(x + x') = f(x) + f(x')$ dès que $xx' \neq 0$.

Voici d'autres exemples d'applications linéaires :

1. Pour une matrice fixée $A \in M_{n,p}(\mathbb{R})$, l'application $f: \mathbb{R}^p \longrightarrow \mathbb{R}^n$ définie par

$$
f (X) = A X
$$

est une application linéaire.

2. L'application nulle, notée $0_{\mathcal{L}(E,F)}$ :

$$
f: E \longrightarrow F \quad f (u) = 0_{F} \quad \text { pour tout } u \in E.
$$

3. L'application identité, notée id $_{E}$ :

$$
f: E \longrightarrow E \quad f (u) = u \quad \text { pour tout } u \in E.
$$

### 6.3. Premières propriétés

Proposition 6.

Soient E et F deux K-espaces vectoriels. Si f est une application linéaire de E dans F, alors :

- $f(0_E) = 0_F,$

- $f(-u) = -f(u)$, pour tout $u \in E$.

Démonstration. Il suffit d'appliquer la définition de la linéarité avec $\lambda = 0$, puis avec $\lambda = -1$.

Pour démontrer qu'une application est linéaire, on peut aussi utiliser une propriété plus « concentrée », donnée par la caractérisation suivante :

Proposition 7 (Caractérisation d'une application linéaire).

Soient E et F deux K-espaces vectoriels et f une application de E dans F. L'application f est linéaire si et seulement si, pour tous vecteurs u et v de E et pour tous scalaires $\lambda$ et $\mu$ de K,

$$
f (\lambda u + \mu v) = \lambda f (u) + \mu f (v).
$$

<!-- p. 36 -->
Plus généralement, une application linéaire $f$ préserve les combinaisons linéaires : pour tous $\lambda_{1},\ldots,\lambda_{n}\in\mathbb{K}$ et tous $\nu_{1},\ldots,\nu_{n}\in E$, on a

$$
f (\lambda_{1} v_{1} + \dots + \lambda_{n} v_{n}) = \lambda_{1} f (v_{1}) + \dots + \lambda_{n} f (v_{n}).
$$

Démonstration.

- Soit $f$ une application linéaire de $E$ dans $F$. Soient $u, v \in E$, $\lambda, \mu \in \mathbb{K}$. En utilisant les deux axiomes de la définition, on a

$$
f (\lambda u + \mu v) = f (\lambda u) + f (\mu v) = \lambda f (u) + \mu f (v).
$$

- Montrons la réciproque. Soit $f: E \to F$ une application telle que $f(\lambda u + \mu v) = \lambda f(u) + \mu f(v)$ (pour tous $u, v \in E$, $\lambda, \mu \in \mathbb{K}$ ). Alors, d'une part $f(u + v) = f(u) + f(v)$ (en considérant le cas particulier où $\lambda = \mu = 1$ ), et d'autre part $f(\lambda u) = \lambda f(u)$ (cas particulier où $\mu = 0$ ).

### Vocabulaire.

Soient E et F deux K-espaces vectoriels.

- Une application linéaire de $E$ dans $F$ est aussi appelée morphisme ou homomorphisme d'espaces vectoriels. L'ensemble des applications linéaires de $E$ dans $F$ est noté $\mathcal{L}(E,F)$.

- Une application linéaire de $E$ dans $E$ est appelée endomorphisme de $E$. L'ensemble des endomorphismes de $E$ est noté $\mathcal{L}(E)$.

### Mini-exercices.

Montrer que les applications suivantes $f_{i}:\mathbb{R}^{2}\to\mathbb{R}^{2}$ sont linéaires. Caractériser géométriquement ces applications et faire un dessin.

1. $f_{1}(x,y) = (-x,-y)$ ;

2. $f_{2}(x,y) = (3x,3y)$ ;

## L10 p. 38, lignes 769-840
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

Alors $d$ est une application linéaire, $\operatorname{car} (\lambda f + \mu g)' = \lambda f' + \mu g'$ et donc $d(\lambda f + \mu g) = \lambda d(f) + \mu d(g)$.

2. L'intégration. Soient $E = \mathcal{C}^0(\mathbb{R},\mathbb{R})$ et $F = \mathcal{C}^1(\mathbb{R},\mathbb{R})$. Soit

$$
\begin{array}{r c l} I: \mathcal {C}^{0} (\mathbb {R}, \mathbb {R}) & \longrightarrow & \mathcal {C}^{1} (\mathbb {R}, \mathbb {R}) \\ f (x) & \longmapsto & \int_{0}^{x} f (t) d t \end{array}
$$

L'application $I$ est linéaire $\operatorname{car} \int_{0}^{x} (\lambda f(t) + \mu g(t)) dt = \lambda \int_{0}^{x} f(t) dt + \mu \int_{0}^{x} g(t) dt$ pour toutes fonctions $f$ et $g$ et pour tous $\lambda, \mu \in \mathbb{R}$.

### 3. Avec les polynômes.

Soit $E = \mathbb{R}_n[X]$ l'espace vectoriel des polynômes de degré $\leqslant n$. Soit $F = \mathbb{R}_{n+1}[X]$ et soit

$$
\begin{array}{r c l} f: & E & \longrightarrow & F \\ & P (X) & \longmapsto & X P (X) \end{array}
$$

Autrement dit, si $P(X)=a_{n}X^{n}+\cdots+a_{1}X+a_{0}$, alors $f(P(X))=a_{n}X^{n+1}+\cdots+a_{1}X^{2}+a_{0}X$.

C'est une application linéaire : $f(\lambda P(X) + \mu Q(X)) = \lambda XP(X) + \mu XQ(X) = \lambda f(P(X)) + \mu f(Q(X))$.

4. La transposition.

$$
\begin{array}{r c l} T: M_{n} (\mathbb {K}) & \longrightarrow & M_{n} (\mathbb {K}) \\ A & \longmapsto & A^{T} \end{array}
$$

Considérons l'application $T$ de $M_{n}(\mathbb{K})$ dans $M_{n}(\mathbb{K})$ donnée par la transposition :

<!-- p. 39 -->
$T$ est linéaire, car on sait que pour toutes matrices $A, B \in M_n(\mathbb{K})$ et tous scalaires $\lambda, \mu \in \mathbb{K}$ :

$$
\left(\lambda A + \mu B\right)^{T} = \left(\lambda A\right)^{T} + \left(\mu B\right)^{T} = \lambda A^{T} + \mu B^{T}.
$$

5. La trace.

$$
\operatorname{tr}: M_{n} (\mathbb {K}) \longrightarrow \mathbb {K}
$$

$$
A \longmapsto \operatorname{tr} A
$$

est une application linéaire car $\operatorname{tr}(\lambda A + \mu B) = \lambda \operatorname{tr} A + \mu \operatorname{tr} B$.

### Mini-exercices.

1. Les applications suivantes sont-elles linéaires?

(a) $\mathbb{R} \longrightarrow \mathbb{R}, x \longmapsto 3x - 2$

(b) $\mathbb{R}^4\longrightarrow \mathbb{R},\quad (x,y,x',y')\longmapsto x\cdot x' + y\cdot y'$

## L10 p. 43, lignes 1056-1078
$$

La composition des applications linéaires se comporte bien :

$$
g \circ (f_{1} + f_{2}) = g \circ f_{1} + g \circ f_{2} \quad (g_{1} + g_{2}) \circ f = g_{1} \circ f + g_{2} \circ f \quad (\lambda g) \circ f = g \circ (\lambda f) = \lambda (g \circ f)
$$

### Vocabulaire.

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels.

- Une application linéaire bijective de $E$ sur $F$ est appelée isomorphisme d'espaces vectoriels. Les deux espaces vectoriels $E$ et $F$ sont alors dits isomorphes.

- Un endomorphisme bijectif de $E$ (c'est-à-dire une application linéaire bijective de $E$ dans $E$ ) est appelé automorphisme de $E$. L'ensemble des automorphismes de $E$ est noté $GL(E)$.

Proposition 12 (Linéarité de l'application réciproque d'un isomorphisme).

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels. Si $f$ est un isomorphisme de $E$ sur $F$, alors $f^{-1}$ est un isomorphisme de $F$ sur $E$.

Démonstration. Comme $f$ est une application bijective de $E$ sur $F$, alors $f^{-1}$ est une application bijective de $F$ sur $E$. Il reste donc à prouver que $f^{-1}$ est bien linéaire. Soient $u'$ et $v'$ deux vecteurs de $F$ et soient $\alpha$ et $\beta$ deux éléments de $\mathbb{K}$. On pose $f^{-1}(u') = u$ et $f^{-1}(v') = v$, et on a alors $f(u) = u'$ et $f(v) = v'$. Comme $f$ est linéaire, on a

$$
