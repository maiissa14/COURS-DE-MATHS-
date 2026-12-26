# Dossier de la partie I

## Plan

I. Structure d'espace vectoriel
  A. L'espace vectoriel R^n
    1. Opérations sur les vecteurs de R^n
    2. Règles de calcul dans R^n
  B. Définition d'un espace vectoriel
    1. Définition et axiomes
    2. Premières conséquences
    3. Règles de calcul
  C. Espaces vectoriels de référence
    1. Espace vectoriel K^n
    2. Produit d'espaces vectoriels
    3. Espaces d'applications et de suites
    4. Matrices et polynômes
  D. Combinaisons linéaires
    1. Combinaison linéaire d'une famille finie
    2. Exemples
II. Sous-espaces vectoriels
III. Familles finies de vecteurs
IV. Somme de deux sous-espaces vectoriels
V. Compléments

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

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | K désigne R ou C partout (L10 prend un corps quelconque) |
| D2 | toutes | - | applications linéaires, dimension, rang, hyperplans : autres chapitres, ne pas les utiliser dans une preuve. « Espace de dimension n » (L10 p.1) : dire seulement R^n |
| D3 | I | R6, R10, R17 | écrire les huit axiomes en toutes lettres, sans le mot groupe ; groupe et morphisme n'apparaissent que dans R10 et R17 |
| D4 | I | R6 | L9 compte dix propriétés car il ajoute la stabilité par les deux lois ; elle est déjà dans la définition des lois : garder huit axiomes |
| D5 | I | R1, R4 | le I.A est une introduction : les huit règles de R^n deviennent les axiomes du I.B ; la preuve pour K^n est au R24 |
| D18 | I, II | R21, R66 | préciser toujours le corps (R ou C) pour l'espace C |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ev-dim-finie-appli-3-p1-1.jpg | triplet de R^3 vu comme un point à gauche, comme un vecteur à droite | R1 |
| ev-dim-finie-appli-3-p2-1.jpg | u, v, u+v (parallélogramme), λu avec λ = 2 et -u dans R^2 | R2 |
| ev-dim-finie-appli-3-p3-1.jpg | parallélogramme montrant u+v = v+u | R4 |
| ev-dim-finie-appli-3-p16-1.jpg | même dessin que p2-1 : u, v, u+v, λu et -u, à ne tracer qu'une fois | R23, R2 |
| ev-dim-finie-appli-3-p17-1.jpg | plan de R^3 passant par l'origine 0 | R25 |

## Programme officiel (pour latex/attendus.tex)

## Programme PTSI (lignes 1382-1435)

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

A - Espaces vectoriels

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Espaces vectoriels

Structure de K-espace vectoriel.                                   Espaces Kn , K[X ], Mn,p (K).
Espace vectoriel des fonctions d’un ensemble dans un               Espace K≠ , cas particulier KN .
espace vectoriel.
Combinaison linéaire d’une famille finie de vecteurs.

b) Sous-espaces vectoriels

Sous-espace vectoriel : définition, caractérisation.               Sous-espace nul. Droite vectorielle.
                                                                   Plan vectoriel de R3 .
                                                                   Sous-espace Kn [X ] de K[X ].
Intersection d’une famille de sous-espaces vectoriels.
Sous-espace vectoriel engendré par une famille finie de            Notation Vect(x i )i 2I .
vecteurs.                                                          Tout sous-espace vectoriel contenant les x i contient
                                                                   Vect(x i )i 2I .



C ONTENUS                                                   C APACITÉS & C OMMENTAIRES
c) Familles finies de vecteurs

Famille génératrice.
Famille libre, liée.                                                    Ajout d’un vecteur à une famille libre.
                                                                        Liberté d’une famille de polynômes à degrés distincts.
Base, coordonnées.                                                      Bases canoniques de Kn , Mn,p (K), Kn [X ]. Bases de poly-
                                                                        nômes à degrés échelonnés dans Kn [X ].

d) Somme de deux sous-espaces

Somme de deux sous-espaces.
Somme directe de deux sous-espaces. Caractérisation par                 La somme F + G est directe si la décomposition de tout
l’intersection.                                                         vecteur de F + G comme somme d’un élément de F et
                                                                        d’un élément de G est unique.
Sous-espaces supplémentaires.                                           On incite les étudiants à se représenter des espaces sup-
                                                                        plémentaires par une figure en dimension 2 et 3.
```

## Programme PT (lignes 267-291)

```
A - Compléments d’algèbre linéaire

Cette section est organisée autour de trois objectifs :
   – consolider les acquis de la classe de première année ;
   – introduire de nouveaux concepts : produit et somme de plusieurs sous-espaces vectoriels, sous-espaces stables, trace,
      hyperplans ;
   – passer du point de vue géométrique au point de vue matriciel et inversement.
Le programme valorise les interprétations géométriques en dimensions 2 et 3 et préconise l’illustration des notions et
résultats par de nombreuses figures.

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Produit d’espaces vectoriels, somme de sous-espaces vectoriels

Produit d’un nombre fini d’espaces vectoriels. Dimension
dans le cas où ces espaces sont de dimension finie.
Somme d’un nombre fini de sous-espaces vectoriels.
Somme directe.                                                     Caractérisation par l’unicité de la décomposition du vec-
En dimension finie, base adaptée à une décomposition               teur nul. Pour la somme de plus de trois sous-espaces,
en somme directe. Dimension d’une somme directe.                   toute autre caractérisation est hors programme.

b) Sous-espaces stables

Sous-espace stable par un endomorphisme. Endomor-                  Les étudiants doivent savoir interpréter une forme matri-
```

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L7:l19-1211 | K est R ou C |
| L7:l104-1211 | E est un K-espace vectoriel |
| L8:l1-311 | K est R ou C |
| L9:l78-688 | K est R ou C |
| L10:l18-166 | les scalaires sont réels, les vecteurs sont des colonnes de R^n |
| L10:l186-1200 | K est un corps quelconque dans la source ; ici K est R ou C |
| L11:l24-1513 | K est R ou C |
| L11:l77-1513 | E est un K-espace vectoriel |
| L10:l1256-1759 | K est un corps quelconque dans la source ; ici K est R ou C ; E est un K-espace vectoriel ; familles finies |

## Énoncés des autres parties (pour les renvois)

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
R193 Composée et réciproque de translations
R195 a+F est un sous-espace vectoriel si et seulement si a appart
R196 Égalité de a+F et a'+F'
R199 Tout point du sous-espace affine peut servir de point de dép
R203 Intersection de deux sous-espaces affines
R208 Partie d'une partie libre, partie contenant une partie liée
R215 Famille génératrice quelconque
R222 Unicité de la décomposition sur une famille libre quelconque
R223 Décomposition dans une base quelconque
R231 Une famille de plus de n vecteurs de R^n est liée
R234 K[X] n'a pas de famille génératrice finie

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R1 | Espace R^n, triplet vu comme point ou comme vecteur | définition | L10:l22-26,L10:l28-30,L10:l32 | I.A.1 | garder L10 |
| R2 | Somme, produit par un scalaire, vecteur nul et opposé dans R^n | définition | L10:l35-45,L10:l47-49 | I.A.1 | garder L10 |
| R3 | Vecteur colonne, vecteur ligne et opérations matricielles | remarque | L10:l77-85 | I.A.1 | garder L10 |
| R4 | Huit propriétés des opérations de R^n | théorème | L10:l53-70,L10:l73,L10:l75 | I.A.2 | à compléter : vérification rapide sur les composantes |
| R5 | Intérêt de la notion générale d'espace vectoriel | remarque | L10:l182 | I.A.2 | garder L10 |
| R6 | Espace vectoriel : loi interne, loi externe et huit axiomes | définition | L7:l25-69,L8:l12-24,L9:l278-303,L10:l186-227,L11:l30-60 | I.B.1 | mixte |
| R7 | Sens des deux lois et de chaque axiome | remarque | L9:l273-275,L10:l343-375,L10:l419-447 | I.B.1 | mixte |
| R8 | Vecteurs, scalaires, addition, multiplication par un scalaire | définition | L7:l71,L8:l26,L9:l305,L10:l306-321,L11:l30-60 | I.B.1 | mixte |
| R9 | Notations λx, 0 et « l'espace vectoriel E » | remarque | L7:l142-148,L10:l51,L10:l306-321,L11:l74,L11:l111-117 | I.B.1 | mixte |
| R10 | Les axiomes de l'addition sont ceux d'un groupe commutatif | remarque | L10:l415-417 | I.B.1 | HP PT/PTSI |
| R11 | Un C-espace vectoriel est aussi un R-espace vectoriel | remarque | L7:l102 | I.B.1 | garder L7 |
| R12 | Un espace vectoriel contient toujours le vecteur nul | remarque | L7:l78,L9:l307-311,L11:l62-64 | I.B.2 | mixte |
| R13 | Unicité du vecteur nul | proposition + preuve | L7:l80-86,L10:l377-381,L10:l383-395 | I.B.2 | mixte |
| R14 | Unicité de l'opposé d'un vecteur | proposition + preuve | L7:l88-100,L10:l377-381,L10:l397-413 | I.B.2 | mixte |
| R15 | Somme de n vecteurs, sans parenthèses | définition | L7:l74-76,L10:l323-329 | I.B.2 | mixte |
| R16 | Produits par 0, par le vecteur nul et par un opposé | proposition + preuve | L7:l104-116,L7:l118-124,L7:l965-989,L8:l3-5,L10:l533-545,L10:l549-565,L11:l79-85 | I.B.3 | mixte |
| R17 | Règles de calcul vues par les morphismes de groupes | preuve | L11:l66-72,L11:l87-93 | I.B.3 | HP PT/PTSI ; autre preuve de R16 |
| R18 | Produit nul : λx = 0 si et seulement si λ = 0 ou x = 0 | proposition + preuve | L7:l126-132,L7:l134-138,L8:l3-5,L9:l95,L9:l358-360,L10:l533-545,L10:l567-579,L11:l95-101,L11:l103-107 | I.B.3 | mixte |
| R19 | Soustraction de vecteurs et distributivité | propriété | L7:l88-100,L10:l547 | I.B.3 | à compléter : preuve par les règles de calcul |
| R20 | K est un K-espace vectoriel | exemple | L7:l171,L11:l121-123 | I.C.1 | mixte |
| R21 | C est un R-espace vectoriel | exemple | L7:l173-177,L10:l531,L11:l125-129 | I.C.1 | mixte |
| R22 | Vecteurs du plan, vecteurs de l'espace | exemple | L9:l313-317 | I.C.1 | garder L9 |
| R23 | Espace vectoriel R^2 | exemple | L10:l231-251,L10:l253 | I.C.1 | garder L10 |
| R24 | K^n est un K-espace vectoriel | proposition + preuve | L7:l155-163,L7:l165-167,L7:l991-1025,L10:l258-276,L11:l131-137 | I.C.1 | mixte |
| R25 | Plan de R^3 passant par l'origine ou non | exemple | L10:l278-302,L10:l304 | I.C.1 | garder L10 |
| R26 | Espace vectoriel produit | proposition + preuve | L8:l28,l32,L11:l140-152,L11:l1254-1264 | I.C.2 | à compléter : axiomes de l'addition vérifiés composante par composante, sans groupe produit |
| R27 | Espace vectoriel E^n | remarque | L11:l154,L11:l174 | I.C.2 | garder L11 |
| R28 | Espace vectoriel des applications d'un ensemble dans E | proposition + preuve | L7:l181-189,L7:l1027-1072,L8:l28-30,L11:l156-166,L11:l1266-1304 | I.C.3 | mixte |
| R29 | Espace vectoriel K^Ω | exemple | L9:l319-329,L11:l168-170 | I.C.3 | mixte |
| R30 | Espace vectoriel des fonctions de R dans R | exemple | L10:l452-488 | I.C.3 | garder L10 |
| R31 | Espace vectoriel des suites à valeurs dans K | corollaire + preuve | L7:l191-193,l197,L10:l490-518,L11:l168-170 | I.C.3 | mixte |
| R32 | Espace vectoriel des matrices de taille (n,p) | corollaire + preuve | L7:l195,l199,L8:l44-46,L10:l520-522,L11:l172 | I.C.4 | mixte |
| R33 | Espace vectoriel K[X] | proposition | L7:l203-207,L10:l524-527,L11:l176-178 | I.C.4 | à compléter : vérification rapide des axiomes sur les coefficients |
| R34 | Espace vectoriel des fractions rationnelles | exemple | L11:l180 | I.C.4 | garder L11 |
| R35 | Liste des espaces et sous-espaces vectoriels de référence | méthode | L8:l153-169,L8:l171-177,L9:l87-91,L9:l319-329 | I.C.4 | mixte |
| R36 | Combinaison linéaire d'une famille finie, coefficients | définition | L7:l212-222,L8:l59-65,L9:l333-343,L10:l769-779,L11:l184-192,L11:l195,L10:l1262-1270 | I.D.1 | mixte |
| R37 | Combinaison linéaire de la famille vide | remarque | L7:l224,L11:l195 | I.D.1 | mixte |
| R38 | Famille finie indexée par un ensemble fini | remarque | L7:l226 | I.D.1 | garder L7 |
| R39 | Combinaison linéaire d'un seul vecteur | remarque | L10:l781 | I.D.1 | garder L10 |
| R40 | (2,-3,-4) combinaison linéaire de deux vecteurs de R^3 | exemple | L7:l228,L11:l197 | I.D.2 | mixte |
| R41 | (3,3,1) combinaison linéaire de deux vecteurs de R^3 | exemple | L10:l783-788 | I.D.2 | garder L10 |
| R42 | (2,1) n'est pas colinéaire à (1,1) | exemple | L10:l792 | I.D.2 | garder L10 |
| R43 | Trouver les coefficients par un système | exemple | L10:l818-838 | I.D.2 | garder L10 |
| R44 | Montrer qu'un vecteur n'est pas combinaison linéaire | exemple | L10:l840-854 | I.D.2 | à compléter : résolution du système, incompatible (μ = 9/8, λ = -11/4, puis 5 ≠ 8) |
| R45 | Polynôme de degré au plus n et famille (1,X,…,X^n) | exemple | L7:l232,L11:l199 | I.D.2 | mixte |
| R46 | Fonction polynomiale de degré 3 | exemple | L10:l794-810 | I.D.2 | garder L10 |
| R47 | ch et sh combinaisons linéaires d'exponentielles | exemple | L7:l234,L11:l201 | I.D.2 | à compléter : écrire les deux égalités |
| R48 | Matrice et matrices élémentaires | exemple | L10:l812-816 | I.D.2 | garder L10 |

# Extraits des sources

## L7 p. 1, lignes 17-242
<!-- p. 2 -->
Dans tout ce chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$.

### I Espaces vectoriels

### 1 Définition et premières propriétés

### Définition 1

Soit $E$ un ensemble muni d'une loi de composition interne, notée « + », et d'une loi de composition externe, notée « · », c'est-à-dire de deux applications :

$$
E \times E \longrightarrow E
$$

et

$\mathbb{K} \times E \longrightarrow E$

$$
(x, y) \longmapsto x + y
$$

$$
(\lambda , x) \longmapsto \lambda \cdot x.
$$

On dit que $(E, +, \cdot)$ est un IK-espace vectoriel, si :

- la loi de composition interne possède les propriétés suivantes :

\* associativité : $\forall (x,y,z)\in E^{3}\quad (x + y) + z = x + (y + z)$ ;

\* commutativité : $\forall(x,y) \in E^{2} \quad x + y = y + x$ ;

\* il existe un élément de $E$, noté $0_E$ et appelé élément neutre, vérifiant :

$$
\forall x \in E x + 0_{E} = 0_{E} + x = x;
$$

\* pour $x \in E$, il existe $x' \in E$ vérifiant: $x + x' = x' + x = 0_E$ ;

- la loi de composition externe vérifie les quatre propriétés suivantes : pour tout $(x,y)\in E^{2}$, et pour tout $(\lambda,\mu)\in\mathbb{K}^{2}$, on a :

(1) $1 \cdot x = x$

(3) $(\lambda + \mu) \cdot x = \lambda \cdot x + \mu \cdot x$

(2) $\lambda \cdot (\mu \cdot x) = (\lambda \mu) \cdot x$

(4) $\lambda \cdot (x + y) = \lambda \cdot x + \lambda \cdot y.$

Terminologie On appelle alors vecteurs les éléments de E et scalaires les éléments de K. La loi de composition interne est appelée addition et la loi de composition externe multiplication par un scalaire.

<!-- p. 3 -->
### Remarques

- L'addition étant associative, on pourra écrire $x + y + z$ sans parenthèses.

- Par définition, un espace vectoriel $E$ n'est pas vide : il contient toujours l'élément neutre $0_E$ pour l'addition, que l'on appelle le vecteur nul.

- Il y a unicité du vecteur nul. En effet, si $0_E \in E$ et $\tilde{0}_E \in E$ vérifient :

$$
\forall x \in E x + 0_{E} = 0_{E} + x = x \text {et} x + \tilde {0}_{E} = \tilde {0}_{E} + x = x,
$$

alors on a $0_{E}=0_{E}+\tilde{0}_{E}=\tilde{0}_{E}$.

- Étant donné $x \in E$, si $x' \in E$ et $x'' \in E$ vérifient :

$$
x + x^{\prime} = x^{\prime} + x = 0_{E} \quad \mathrm{et} \quad x + x^{\prime \prime} = x^{\prime \prime} + x = 0_{E},
$$

alors, par associativité de l'addition, on a :

$$
x^{\prime} = x^{\prime} + 0_{E} = x^{\prime} + \left(x + x^{\prime \prime}\right) = \left(x^{\prime} + x\right) + x^{\prime \prime} = 0_{E} + x^{\prime \prime} = x^{\prime \prime}.
$$

Ainsi, un tel vecteur $x'$ est unique; il est appelé l'opposé de x et est noté -x. Pour $(x,y)\in E^{2}$, le vecteur $x+(-y)$ est noté x-y.

- Si $(E, +, \cdot)$ est un $\mathbb{C}$ -espace vectoriel, alors la restriction de la loi externe à $\mathbb{R} \times E$ confère à $E$ une structure de $\mathbb{R}$ -espace vectoriel. En effet, les propriétés portant sur la loi externe étant vérifiées pour $(\lambda, \mu) \in \mathbb{C}^2$, elles le sont a fortiori pour $(\lambda, \mu) \in \mathbb{R}^2$.

Dans toute la suite de ce chapitre, on considère un $\mathbb{K}$ -espace vectoriel $(E, +, \cdot)$.

### Proposition 1

Pour $\lambda \in \mathbb{K}$ et $x\in E$, on a :

$$
(i) 0 \cdot x = 0_{E} \quad \text { et } \quad \lambda \cdot 0_{E} = 0_{E};
$$

$$
(i i) \lambda \cdot (-x) = - (\lambda \cdot x) = (-\lambda) \cdot x.
$$

Démonstration page 766

Principe de démonstration.

- Pour $(i)$, partir de $(0 + 0) \cdot x = 0 \cdot x$ et de $\lambda \cdot (0_E + 0_E) = \lambda \cdot 0_E$.

- Pour (ii), calculer $\lambda \cdot (-x) + \lambda \cdot x$ et $\lambda \cdot x + (-\lambda) \cdot x$.

### Proposition 2

Pour $\lambda \in \mathbb{K}$ et $x\in E$, on a :

$$
\lambda \cdot x = 0_{E} \iff (\lambda = 0 \text { ou } x = 0_{E}).
$$

Démonstration. Le sens réciproque est assuré par le point (i) de la proposition précédente. Montrons le sens direct. Supposons $\lambda \cdot x = 0_E$ et $\lambda \neq 0$. Le caractère non nul de $\lambda$ permet d'écrire :

$$
x = 1 \cdot x = (\lambda^{-1} \lambda) \cdot x = \lambda^{-1} \cdot (\lambda \cdot x) = \lambda^{-1} \cdot 0_{E} = 0_{E}.
$$

### Notations

- Pour $\lambda \in \mathbb{K}$ et $x \in E$, on écrit souvent plus simplement $\lambda x$ au lieu de $\lambda \cdot x$.

- S'il n'y a pas d'ambiguïté, le vecteur nul de $E$ est simplement noté 0 plutôt que $0_E$.

Nous adopterons ces notations simplifiées dans la suite.

<!-- p. 4 -->
### 2 Espaces vectoriels fondamentaux

Les exemples de cette section ne sont pas uniquement illustratifs ; ils font partie intégrante du cours et l'on pourra y faire référence.

Proposition 3

Pour $n \in \mathbb{N}^*$, l'ensemble $\mathbb{K}^n$ muni des lois définies par :

$$
\begin{array}{c} (x_{1}, \ldots , x_{n}) + (y_{1}, \ldots , y_{n}) = (x_{1} + y_{1}, \ldots , x_{n} + y_{n}) \\ \lambda \cdot (x_{1}, \ldots , x_{n}) = (\lambda x_{1}, \ldots , \lambda x_{n}) \end{array}
$$

est un $\mathbb{K}$ -espace vectoriel.

-Démonstration page 766.

Principe de démonstration. On montre que les huit axiomes de la définition sont vérifiés.

Ex. 1. En particulier, l'ensemble $\mathbb{K}$ muni de son addition et de sa multiplication, vue comme une loi externe, est un $\mathbb{K}$ -espace vectoriel. Ainsi, IR est un IR-espace vectoriel, et $\mathbb{C}$ est un $\mathbb{C}$ -espace vectoriel.

Ex. 2. L'ensemble C est aussi un IR-espace vectoriel si on le munit de son addition et de la loi externe :

$$
\begin{array}{ccc} \mathbb {R} \times \mathbb {C} & \longrightarrow & \mathbb {C} \\ (\lambda , x) & \longmapsto & \lambda x. \end{array}
$$

Proposition 4

Étant donné un $\mathbb{K}$ -espace vectoriel $E$ et un ensemble $\Omega$, l'ensemble $E^{\Omega}$ des applications de $\Omega$ dans $E$ est un $\mathbb{K}$ -espace vectoriel pour les lois + et $\cdot$ définies par :

$$
\begin{array}{r l r l r l r l r} {f + g: \Omega} & {\longrightarrow} & {E} & & {\mathrm{et}} & & {\lambda \cdot f: \Omega} & {\longrightarrow} & {E} \\ {t} & {\longmapsto} & {f (t) + g (t)} & & & & {t} & {\longmapsto} & {\lambda \cdot f (t).} \end{array}
$$

.Démonstration page 766.

Çorollaire 5

- L'ensemble $\mathbb{K}^{\mathbb{N}}$ des suites à valeurs dans $\mathbb{K}$, muni de l'addition et de la multiplication par un scalaire (cf. chapitre 9), est un $\mathbb{K}$ -espace vectoriel.

- L'ensemble $\mathcal{M}_{n,p}(\mathbb{IK})$ des matrices de taille $(n,p)$, muni de l'addition et de la multiplication par un scalaire (cf. chapitre 19), est un $\mathbb{IK}$ -espace vectoriel.

Démonstration. Le premier point est une conséquence immédiate de la proposition précédente en prenant $E = \mathbb{I}\mathsf{K}$ et $\Omega = \mathbb{N}$.

Le second également, en remarquant que $\mathcal{M}_{n,p}(\mathbb{K}) = \mathbb{K}^{[[1,n]]\times [[1,p]]}$.

Enfin, les propriétés des opérations définies sur les polynômes (cf. chapitre 20) permettent de montrer la proposition suivante.

Proposition 6

L'ensemble $\mathbb{K}[X]$ des polynômes à coefficients dans $\mathbb{K}$, muni de la somme et de la multiplication par un scalaire, est un $\mathbb{K}$ -espace vectoriel.

<!-- p. 5 -->
### 3 Combinaison linéaire

### Définition 2

Soit $n \in \mathbb{N}$ et $(x_1, \ldots, x_n)$ une famille finie de vecteurs de $E$. On dit qu'un vecteur $x \in E$ est une combinaison linéaire de la famille $(x_1, \ldots, x_n)$ s'il existe $(\lambda_1, \ldots, \lambda_n) \in \mathbb{K}^n$ tel que :

Exo 21.1

$$
x = \sum_{k = 1}^{n} \lambda_{k} x_{k}.
$$

Terminologie On dit aussi que x est combinaison linéaire des vecteurs $x_{1},\ldots,x_{n}$.

Convention Si n = 0 alors la famille est vide; toute combinaison linéaire de la famille vide est égale au vecteur nul.

Remarque Plutôt que d'avoir ses vecteurs numérotés de 1 à n, une famille finie peut plus généralement apparaître sous la forme $(x_{i})_{i\in I}$ avec I un ensemble fini. Une combinaison linéaire de ses vecteurs s'écrit alors sous la forme $\sum_{i\in I}\lambda_{i}x_{i}$.

Ex. 3. Dans le IR-espace vectoriel $\mathbb{R}^3$, le vecteur $x = (2, -3, -4)$ est une combinaison linéaire des vecteurs $x_1 = (1, 0, 1)$ et $x_2 = (0, 1, 2)$. En effet, on a $x = 2x_1 - 3x_2$.

Ex. 4. Dans $\mathbb{IK}[X]$, tout polynôme de degré au plus $n$ est une combinaison linéaire de la famille $(1, X, X^2, \ldots, X^n)$.

Ex. 5. Dans $\mathbb{R}^{\mathbb{R}}$, les fonctions ch et sh sont des combinaisons linéaires des fonctions $x \mapsto e^{x}$ et $x \mapsto e^{-x}$.

### II Sous-espaces vectoriels

### 1 Définition et exemples

Exo 21.2

## L7 p. 19, lignes 957-1080
Ex. 52. La famille $(1, i)$ est une base du IR-espace vectoriel C, puisqu'elle est libre et qu'elle est génératrice de C comme on l'a vu précédemment. Les coordonnées d'un nombre complexe dans la base $(1, i)$ sont ses parties réelle et imaginaire.

<!-- p. 20 -->
### Démonstrations

Proposition 1 Soit $x \in E$ et $\lambda \in K$.

(i) Comme $0 = 0 + 0$, l'une des propriétés de la loi externe donne :

$$
0 \cdot x = (0 + 0) \cdot x = 0 \cdot x + 0 \cdot x.
$$

En ajoutant aux deux membres l'opposé de $0 \cdot x$, on obtient $0_{E} = 0 \cdot x$.

On montre de même $\lambda\cdot0_{E}=0_{E}$ en partant de $\lambda\cdot0_{E}=\lambda\cdot(0_{E}+0_{E})$.

(ii) Pour $x \in E$ et $\lambda \in \mathbb{K}$, on a :

$$
\lambda \cdot x + (-\lambda) \cdot x = (\lambda - \lambda) \cdot x = 0 \cdot x = 0_{E},
$$

donc $(-\lambda)\cdot x$ est l'opposé de $\lambda\cdot x$ et ainsi $(-\lambda)\cdot x=-(\lambda\cdot x)$.

On montre de même l'autre relation en remarquant :

$$
\lambda \cdot (-x) + \lambda \cdot x = \lambda \cdot (-x + x) = \lambda \cdot 0_{E} = 0_{E}.
$$

### Proposition 3

- \* La loi + ainsi définie est commutative et associative car l'addition dans IK l'est.

\* De plus, pour tout $(x_{1},\ldots,x_{n})\in\mathbb{K}^{n}$, on a :

$$
(x_{1}, \dots , x_{n}) + (0, \dots , 0) = (0, \dots , 0) + (x_{1}, \dots , x_{n}) = (x_{1}, \dots , x_{n})
$$

donc $(0,\ldots,0)$ est élément neutre pour + et l'on a :

$$
(x_{1}, \dots , x_{n}) + (-x_{1}, \dots ,-x_{n}) = (-x_{1}, \dots ,-x_{n}) + (x_{1}, \dots , x_{n}) = (0, \dots , 0)
$$

donc $(x_{1},\ldots,x_{n})$ possède un opposé pour +.

- Enfin, pour $\left((x_1,\ldots ,x_n),(y_1,\ldots ,y_n)\right)\in (\mathbb{K}^n)^2$ et $(\lambda ,\mu)\in \mathbb{K}^2$, on a :

\* $1 \cdot (x_{1}, \ldots, x_{n}) = (1 \times x_{1}, \ldots, 1 \times x_{n}) = (x_{1}, \ldots, x_{n})$ ;

$$
* \quad \lambda \cdot (\mu \cdot (x_{1}, \dots , x_{n})) = \lambda \cdot (\mu x_{1}, \dots , \mu x_{n}) = (\lambda \mu x_{1}, \dots , \lambda \mu x_{n}) = (\lambda \mu) \cdot (x_{1}, \dots , x_{n});
$$

$$
\begin{array}{r c l} * & (\lambda + \mu) \cdot (x_{1}, \ldots , x_{n}) & = & ((\lambda + \mu) x_{1}, \ldots , (\lambda + \mu) x_{n}) \\ & & = & (\lambda x_{1}, \ldots , \lambda x_{n}) + (\mu x_{1}, \ldots , \mu x_{n}) \\ & & = & \lambda \cdot (x_{1}, \ldots , x_{n}) + \mu \cdot (x_{1}, \ldots , x_{n}); \end{array}
$$

$$
\begin{array}{r c l} * & \lambda \cdot ((x_{1}, \ldots , x_{n}) + (y_{1}, \ldots , y_{n})) & = & \lambda \cdot (x_{1} + y_{1}, \ldots , x_{n} + y_{n}) \\ & & = & (\lambda x_{1} + \lambda y_{1}, \ldots , \lambda x_{n} + \lambda y_{n}) \\ & & = & \lambda \cdot (x_{1}, \ldots , x_{n}) + \lambda \cdot (y_{1}, \ldots , y_{n}); \end{array}
$$

ce qui prouve que la loi externe ainsi définie vérifie les quatre conditions requises.

### Proposition 4

- Vérifions les propriétés portant sur la loi interne.

\* La loi + ainsi définie est commutative et associative car l'addition dans $E$ l'est.

\* De plus, la fonction nulle $\Omega \longrightarrow E$ est élément neutre pour la loi +.

$$
t \longmapsto 0_{E}
$$

\* Enfin, toute fonction $f \in E^{\Omega}$ a pour opposée la fonction $-f: \Omega \longrightarrow E$

$$
t \quad \longmapsto \quad - f (t).
$$

- Montrons les quatre propriétés portant sur la loi externe.

Soit $f$ et $g$ deux éléments de $E^{\Omega}$ et $(\lambda, \mu) \in \mathbb{K}^{2}$.

\* On a $1 \cdot f = f$ car, pour tout $t \in \Omega$ :

$$
\bigl (1 \cdot f \bigr) (t) = 1 \cdot f (t) = f (t).
$$

<!-- p. 21 -->
\* On a $\lambda \cdot (\mu \cdot f) = (\lambda \mu) \cdot f$ car, pour tout $t \in \Omega$ :

$$
\lambda \cdot (\mu \cdot f) (t) = \lambda \cdot (\mu \cdot f (t)) = (\lambda \mu) \cdot f (t) = ((\lambda \mu) \cdot f) (t).
$$

\* De plus, on a $(\lambda + \mu) \cdot f = \lambda \cdot f + \mu \cdot f$ car, pour tout $t \in \Omega$ :

$$
\big ((\lambda + \mu) \cdot f \big) (t) = (\lambda + \mu) \cdot f (t) = \lambda \cdot f (t) + \mu \cdot f (t) = (\lambda \cdot f + \mu \cdot f) (t).
$$

\* Enfin, on a $\lambda \cdot (f + g) = \lambda \cdot f + \lambda \cdot g$ car, pour tout $t \in \Omega$ :

$$
\left(\lambda \cdot (f + g)\right) (t) = \lambda \cdot ((f + g) (t)) = \lambda \cdot (f (t) + g (t)) = \lambda \cdot f (t) + \lambda \cdot g (t) = (\lambda \cdot f + \lambda \cdot g) (t).
$$

Proposition 9 Posons $F = \bigcap_{i\in I}F_i$.

- Chaque sous-espace vectoriel $F_{i}$ contient 0, donc leur intersection $F$ aussi.

- Soit $(x,y)\in F^{2}$ et $\lambda\in\mathbb{K}$. Pour tout $i\in I$, on a $x\in F_{i}$ et $y\in F_{i}$ donc, comme $F_{i}$ est un sous-espace vectoriel, $\lambda x+y\in F_{i}$. Par suite, $\lambda x+y$ appartient à $F$.

Ainsi, F est un sous-espace vectoriel.

## L8 p. 1, lignes 1-73
<!-- p. 1 -->
```txt
Proposition 17.1.— Règles de calculs dans un espace vectoriel —. Soit E un K-espace vectoriel.
Pour tout vecteur x de E et tout scalaire λ de K, on a :
• λ · x = 0_E ⇔ λ = 0_K ou x = 0_E; • (-1_K) · x = -x.
```

## Résumé de cours

Dans tout ce chapitre, K désigne R ou C.

### Espaces vectoriels

Définition : Soit E un ensemble non vide, muni de deux lois – l'une de composition interne notée + : $E \times E \rightarrow E$ et l'autre de composition externe noté · : $K \times E \rightarrow E$. On dit que le triplet $(E, +, \cdot)$ est un espace vectoriel sur le corps K (on dit aussi un K-espace vectoriel), si les conditions suivantes sont réalisées :

- $(E, +)$ est un groupe abélien, dont on note $0_E$ l'élément neutre;

- $\forall (\lambda, \mu) \in \mathbb{K}^2$, $\forall x \in E$, $\lambda \cdot (\mu \cdot x) = (\lambda \times \mu) \cdot x$ ;

- $\forall (\lambda ,\mu)\in \mathbb{K}^2,\forall x\in E,(\lambda +\mu)\cdot x = \lambda \cdot x + \mu \cdot x;$

- $\forall \lambda \in \mathbb{K}, \forall (x, y) \in E^2, \lambda \cdot (x + y) = \lambda \cdot x + \lambda \cdot y$ ;

- $\forall x\in E,1_{\mathbb{K}}\cdot x = x.$

Lorsqu'on a affaire à un K-espace vectoriel E, les éléments x de l'espace vectoriel E sont appelés des vecteurs et les éléments λ du corps K sont appelés des scalaires.

### Proposition 17.2.— Construction d'espaces vectoriels

- Soit $F$ un $\mathbb{K}$ -espace vectoriel. L'ensemble $\mathcal{F}(X,F)$ est un espace vectoriel sur $\mathbb{K}$.

- Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels. Le produit $E \times F$ est un espace vectoriel sur $\mathbb{K}$.

### Sous-espaces vectoriels

Définition : Étant donné un K-espace vectoriel $(E, +, \cdot)$ et F une partie de E, on dit que F est un sous-espace vectoriel de E si les deux conditions suivantes sont satisfaites :

- $F$ est non vide (ou de manière équivalente, le vecteur nul $0_E$ appartient à $F$ );

- $F$ est stable par combinaison linéaire: $\forall (x,y)\in F^2$, $\forall (\lambda ,\mu)\in \mathbb{K}^2$, $\lambda \cdot x + \mu \cdot y\in F$.

Proposition 17.3.— Un sous-espace vectoriel d'un K-espace vectoriel est un K-espace vectoriel.

### Exemples :

- $\mathcal{M}_{n,p}(\mathbb{K})$ est un $\mathbb{K}$ -espace vectoriel ( $\mathbb{K}$ -ev) $\mathcal{S}_n(\mathbb{K})$, $\mathcal{A}_n(K)$ en sont des sous-espaces;

- $\mathbb{K}^n$ est un $\mathbb{K}$ -ev et les solutions d'un système linéaire homogène forment un sous-espace;

- $\mathbb{K}[X]$ est un $\mathbb{K}$ -ev et pour tout $n \in \mathbb{N}$, $\mathbb{K}_n[X]$ en est un sous-espace;

- $\mathcal{C}(I, \mathbb{K})$ est un $\mathbb{K}$ -ev et par exemple, l'ensemble des solutions d'une équation différentielle linéaire homogène en est un sous-espace.

<!-- p. 2 -->
Proposition 17.4.— Intersection de sous-espaces vectoriels —.Soit $(F_i)_{i \in I}$ une famille de sous-espaces vectoriels d'un K-espace vectoriel E. Alors $\bigcap_{i \in I} F_i$ est un sous-espace vectoriel de E.

### Sous-espaces vectoriels engendrés

Définition : Soit E un K-espace vectoriel.

- Étant donné une famille finie $x_1, \ldots, x_n$ de vecteurs de $E$, on appelle combinaison linéaire des vecteurs $x_1, x_2, \ldots, x_n$, toute somme vectorielle de la forme :

$$
\lambda_{1} \cdot x_{1} + \lambda_{2} \cdot x_{2} + \dots + \lambda_{n} \cdot x_{n} = \sum_{k = 1}^{n} \lambda_{k} \cdot x_{k}, o \dot {u} (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {K}^{n}.
$$

- Si A une partie de E, on appelle combinaison linéaire de vecteurs de A, toute combinaison linéaire d'une famille finie de vecteurs de A.

Remarque : une combinaison linéaire d'une famille de vecteurs est toujours une somme finie.

Proposition-Définition 17.5.— Soit E un K-espace vectoriel, A une partie de E. On appelle sous-espace vectoriel engendré par A, et on note Vect(A) l'ensemble de toutes les combinaisons linéaires de vecteurs de A. Vect(A) est le plus petit sous-espace vectoriel de E contenant A.

### Sous-espaces supplémentaires

## L8 p. 3, lignes 145-185
Vocabulaire : Soit $\mathcal{B} = (x_i)_{1 \leqslant i \leqslant n}$ une base de $E$. Les scalaires $(\lambda_i)_{1 \leqslant i \leqslant n}$ tels que $x = \sum_{1 \leqslant i \leqslant n} \lambda_i \cdot x_i$ s'appellent les coordonnées du vecteur $x$ dans la base $\mathcal{B}$.

<!-- p. 6 -->
### Méthodes

### Espaces vectoriels et sous-espaces vectoriels

### Espaces vectoriels de référence

Les structures d'espaces vectoriels classiques doivent être parfaitement connues.

### Méthode 17.1.— Comment reconnaître un espace vectoriel de référence

Munis de leurs additions internes et de leurs multiplications externes, les ensembles suivants sont des espaces vectoriels sur K :

- $(\mathbb{K}^n, +, \cdot)$, l'ensemble des $n$ -uplets de nombres;

- $(\mathbb{K}[X], +, \cdot)$, l'ensemble des polynômes à coefficients dans $\mathbb{K}$ ;

- $(\mathcal{F}(I,\mathbb{K}), + ,\cdot)$, l'ensemble des fonctions de $I$ vers $\mathbb{K}$ ;

- $(\mathbb{K}^{\mathbb{N}}, +, \cdot)$, l'ensemble des suites de nombres réels ou complexes;

- $(\mathcal{M}_{n,p}(\mathbb{K}), +, \cdot)$, l'ensemble des matrices de taille $n \times p$ à coefficients dans $\mathbb{K}$.

En vertu de la proposition 17.3, un sous-espace vectoriel est un espace vectoriel à part entière, les sous-espaces vectoriels classiques sont autant d'exemples d'espaces vectoriels à connaître :

Méthode 17.2.— Comment reconnaître un sous-espace vectoriel de référence Munis de leurs additions internes et de leurs multiplications externes, les ensembles suivant sont des espaces vectoriels sur K :

- $(\mathbb{K}_n[X], +, \cdot)$, l'ensemble des polynômes de degré inférieur ou égal à $n$ ;

- $(\mathcal{C}^n (I,\mathbb{K}), + ,\cdot)$, l'ensemble des fonctions de classe $\mathcal{C}^n$ sur $I$ à valeurs dans $\mathbb{K}$.

### Sous-espaces vectoriels

Méthode 17.3.— Comment montrer qu'un ensemble est un sous-espace vectoriel

La plupart du temps, pour montrer qu'une partie F d'un espace vectoriel E est une sous-espace vectoriel de E, on met en œuvre la définition des sous-espaces vectoriels :

1 On montre que F est non vide : il suffit de vérifier que $0_{E} \in F$.

## L9 p. 4, lignes 79-103
### En résumé

### A. Espaces vectoriels

### CONNAÎTRE

- Déf : Espace vectoriel.

- Th : Des $\mathbb{R}$ -espaces vectoriels :

l'ensemble des vecteurs du plan, l'ensemble des vecteurs de l'espace, R, C, $R^{n}$, R[X], $\mathcal{F}(\mathbb{R};\mathbb{R})$, $\mathcal{F}(\mathbb{N};\mathbb{R})$, $\mathcal{M}_{n,p}(\mathbb{R})$.

- Th : Des $\mathbb{C}$ -espaces vectoriels : $\mathbb{C}$, $\mathbb{C}^n$, $\mathbb{C}[X]$, $\mathfrak{F}(\mathbb{R};\mathbb{C})$, $\mathfrak{F}(\mathbb{N};\mathbb{C})$, $\mathcal{M}_{n,p}(\mathbb{C})$.

- Déf : Combinaison linéaire de vecteurs.

- Th : Soit $E$ un $\mathbf{K}$ -espace vectoriel, $u \in E$ et $\lambda \in \mathbf{K}$. $\lambda u = 0 \Leftrightarrow \lambda = 0$ ou $u = 0$.

- Déf : Sous-espace vectoriel.

- Th : Caractérisation d'un sous-espace vectoriel $F$ par $F$ non vide et $F$ stable par combinaison linéaire.

- Th : $\mathbb{R}_n[X]$ est un sous-espace vectoriel de $\mathbb{R}[X]$.

- Déf : Hyperplan de $\mathbf{K}^n$.

## L9 p. 5, lignes 265-368
- Construire un supplémentaire d'un sous-espace vectoriel dans un espace vectoriel.

<!-- p. 6 -->
### 1. Espace vectoriel

### 1. 1. Définition

La définition d'un espace vectoriel n'est pas à savoir par cœur !

Il faut cependant se rappeler qu'un espace vectoriel est un ensemble possédant deux lois (opérations).

```txt
Definition : Espace vectoriel

Soit E un ensemble muni de deux opérations :
    ★ une interne (appelée addition et notée temporairement ⊕) entre deux éléments de E.
    ★ une externe (appelée multiplication et notée temporairement ⊗) entre un élément de K et un élément de E.
On dit que E est un K-espace vectoriel (ou espace vectoriel sur K) si les deux opérations vérifient les dix propriétés suivantes :
• (E, ⊕) est un groupe commutatif, c'est-à-dire que :
Groupe
    (i⁺) La loi ⊕ est interne.
    ie ∀ (u ; v) ∈ E², u ⊕ v ∈ E (on parle de stabilité par addition).
    (ii⁺) La loi ⊕ est associative dans E.
    ie ∀ (u ; v ; w) ∈ E³, (u ⊕ v) ⊕ w = u ⊕ (v ⊕ w).
    (iii⁺) La loi ⊕ possède un élément neutre dans E, noté 0 et parfois 0E.
    ie ∀ u ∈ E, 0 ⊕ u = u ⊕ 0 = u.
    (iv⁺) Tout élément de E admet un symétrique par la loi ⊕.
    ie ∀ u ∈ E, ∃ u' ∈ E, u ⊕ u' = u' ⊕ u = 0.
    On notera l'opposé de u : u' = -u.
    (v⁺) La loi ⊕ est commutative.
    ie ∀ (u ; v) ∈ E², u ⊕ v = v ⊕ u.
• La multiplication externe ⊗ vérifie les propriétés suivantes :
    (i×) ∀ u ∈ E, ∀ λ ∈ K, λ ⊗ u ∈ E (on parle de stabilité par produit par un scalaire).
    (ii×) ∀ (u , v) ∈ E², ∀ λ ∈ K, λ ⊗ (u ⊕ v) = (λ ⊗ u) ⊕ (λ ⊗ v).
    (iii×) ∀ u ∈ E, ∀ (λ , μ) ∈ K², (λ + μ) ⊗ u = (λ ⊗ u) ⊕ (μ ⊗ u).
    (iv×) ∀ u ∈ E, ∀ (λ , μ) ∈ K², (λμ) ⊗ u = λ ⊗ (μ ⊗ u).
    (v×) ∀ u ∈ E, 1 ⊗ u = u.
```

Les éléments de E sont des vecteurs, et les éléments de K sont des scalaires.

Remarques : • Tout K-espace vectoriel contient l'élément neutre de l'addition, le vecteur nul.

- Tout $K$ -espace vectoriel est stable pour l'addition.

- Tout $K$ -espace vectoriel est stable pour la multiplication par un scalaire.

### 1. 2. Exemples d'espaces vectoriels

Les ensembles suivants sont des espaces vectoriels. Il faut les connaître par cœur.

- L'ensemble des vecteurs du plan (ou de l'espace)

- L'ensemble des n-uplets de nombres réels $\mathbb{R}^n$ (ou de nombres complexes $\mathbb{C}^n$ ).

- L'ensemble $K^{\Omega}$ des applications 'un ensemble non vide $\Omega$ dans $K$.

Et en particulier : l'ensemble $K^{I}$ ou $\mathcal{F}(I;K)$ des fonctions définies sur un intervalle I à valeurs dans K.

l'ensemble $K^{N}$ des suites à valeurs dans K.

- L'ensemble $K[X]$ des polynômes à coefficients dans $K$.

- L'ensemble $\mathcal{M}_{n,p}(\boldsymbol{K})$ des matrices à $n$ lignes et $p$ colonnes à coefficients dans $\boldsymbol{K}$.

### 1. 3. Combinaison linéaire

Definition : Combinaison lineaire

Soit E un K-espace vectoriel et n vecteurs  $u_{1}, u_{2}, \ldots, u_{n}$  de E.

$u \in E$  est une combinaison linéaire de  $u_{1}, u_{2}, \ldots, u_{n}$  si u peut s'écrire sous la forme:

$u = a_{1}u_{1} + a_{2}u_{2} + \ldots + a_{n}u_{n}$

où  $a_{1}, a_{2}, \ldots, a_{n}$  sont des éléments de K.

Autrement dit, u est une combinaison linéaire des vecteurs  $u_{1}, \ldots, u_{n}$  si  $\exists (a_{1}; \ldots; a_{n}) \in K^{n}, u = a_{1}u_{1} + a_{2}u_{2} + \ldots + a_{n}u_{n}$.

<!-- p. 7 -->
Définition : Stabilité d'un ensemble par combinaison linéaire

Soit $F$ un ensemble.

$F$ est stable par combinaison linéaire si $\forall (u; v) \in F^2, \forall (\lambda; \mu) \in F^2, \lambda u + \mu v \in F.$

Autrement dit, un ensemble est stable par combinaison linéaire si toute combinaison d'éléments de $F$ est un élément de $F$.

### Méthode

Pour démontrer qu'un ensemble $F$ est stable par combinaison linéaire, on prend deux éléments $u$ et $v$ de $F$. On écrit alors immédiatement ce que cela signifie. On prend deux scalaires $\lambda$ et $\mu$ de $K$ et on forme une combinaison linéaire $\lambda u + \mu v$. Il est souvent utile de lui donner un nom. Par exemple: $w = \lambda u + \mu v$. On démontre que $w \in F$. Il peut être utile d'écrire, même au brouillon, ce que signifie le fait que $w \in F$.

### Théorème

Soit $E$ un $\pmb{K}$-espace vectoriel. Soit $u \in E$, Soit $\lambda \in \pmb{K}$. $\lambda u = 0_E \Leftrightarrow (\lambda = 0_K \text{ ou } u = 0_E)$.

### 2. Sous-espace vectoriel 2. 1. Définition

Définition : Sous-espace vectoriel

Soit $E$ un $K$-espace vectoriel. On dit que $F$ est un sous-espace vectoriel de $E$ si $F$ est un sous-ensemble non vide de $E$, qui, muni des mêmes lois que $E$, est un $K$-espace vectoriel.

Méthode

## L10 p. 1, lignes 14-93
- une introduction avant d'attaquer le cours détaillé sur les espaces vectoriels,

- une source d'exemples à lire en parallèle du cours sur les espaces vectoriels.

### 1. Vecteurs de $\mathbb{R}^n$

### 1.1. Opérations sur les vecteurs

- L'ensemble des nombres réels $\mathbb{R}$ est souvent représenté par une droite. C'est un espace de dimension 1.

- Le plan est formé des couples $\binom{x_1}{x_2}$ de nombres réels. Il est noté $\mathbb{R}^2$. C'est un espace à deux dimensions.

- L'espace de dimension 3 est constitué des triplets de nombres réels $\left( \begin{array}{c}x_{1}\\ x_{2}\\ x_{3} \end{array} \right)$. Il est noté $\mathbb{R}^3$.

Le symbole $\begin{pmatrix} x_{1} \\ x_{2} \\ x_{3} \end{pmatrix}$ a deux interprétations géométriques : soit comme un point de l'espace (figure de gauche), soit comme un vecteur (figure de droite) :

![Figure](figures/ev-dim-finie-appli-3-p1-1.jpg)

On généralise ces notions en considérant des espaces de dimension n pour tout entier positif $n = 1, 2, 3, 4, \ldots$. Les éléments de l'espace de dimension n sont les n-uples $\begin{pmatrix} x_{1} \\ x_{2} \\ \vdots \\ x_{n} \end{pmatrix}$ de nombres réels. L'espace de dimension n est noté $R^{n}$. Comme en dimensions 2 et 3, le n-uple $\begin{pmatrix} x_{1} \\ x_{2} \\ \vdots \\ x_{n} \end{pmatrix}$ dénote aussi bien un point qu'un vecteur de l'espace de dimension n.

<!-- p. 2 -->
Soient $u = \begin{pmatrix} u_1 \\ u_2 \\ \vdots \\ u_n \end{pmatrix}$ et $v = \begin{pmatrix} v_1 \\ v_2 \\ \vdots \\ v_n \end{pmatrix}$ deux vecteurs de $\mathbb{R}^n$.

Définition 1.

- Somme de deux vecteurs. Leur somme est par définition le vecteur $u + v = \begin{pmatrix} u_1 + v_1 \\ \vdots \\ u_n + v_n \end{pmatrix}$.

- Produit d'un vecteur par un scalaire. Soit $\lambda \in \mathbb{R}$ (appelé un scalaire): $\lambda \cdot u = \begin{pmatrix} \lambda u_1 \\ \vdots \\ \lambda u_n \end{pmatrix}$

- Le vecteur nul de $\mathbb{R}^n$ est le vecteur $0 = \begin{pmatrix} 0 \\ \vdots \\ 0 \end{pmatrix}$.

- L'opposé du vecteur $u = \begin{pmatrix} u_1 \\ \vdots \\ u_n \end{pmatrix}$ est le vecteur $-u = \begin{pmatrix} -u_1 \\ \vdots \\ -u_n \end{pmatrix}$.

Voici des vecteurs dans $\mathbb{R}^{2}$ (ici $\lambda=2$ ):

![Figure](figures/ev-dim-finie-appli-3-p2-1.jpg)

Dans un premier temps, vous pouvez noter $\vec{u},\vec{v},\vec{0}$ au lieu de u, v, 0. Mais il faudra s'habituer rapidement à la notation sans flèche. De même, si $\lambda$ est un scalaire et u un vecteur, on notera souvent $\lambda u$ au lieu de $\lambda\cdot u$.

Théorème 1.
Soient $u = \begin{pmatrix} u_{1} \\ \vdots \\ u_{n} \end{pmatrix}$, $v = \begin{pmatrix} v_{1} \\ \vdots \\ v_{n} \end{pmatrix}$ et $w = \begin{pmatrix} w_{1} \\ \vdots \\ w_{n} \end{pmatrix}$ des vecteurs de $R^{n}$ et $\lambda, \mu \in R$. Alors :

1. $u + v = v + u$

2. $u + (v + w) = (u + v) + w$

3. $u + 0 = 0 + u = u$

4. $u + (-u) = 0$

5. $1 \cdot u = u$

6. $\lambda \cdot (\mu \cdot u) = (\lambda \mu)\cdot u$

7. $\lambda \cdot (u + v) = \lambda \cdot u + \lambda \cdot v$

8. $(\lambda + \mu) \cdot u = \lambda \cdot u + \mu \cdot u$

<!-- p. 3 -->
![Figure](figures/ev-dim-finie-appli-3-p3-1.jpg)

Chacune de ces propriétés découle directement de la définition de la somme et de la multiplication par un scalaire. Ces huit propriétés font de $R^{n}$ un espace vectoriel. Dans le cadre général, ce sont ces huit propriétés qui définissent ce qu'est un espace vectoriel.

### 1.2. Représentation des vecteurs de $\mathbb{R}^{n}$

Soit $u = \begin{pmatrix} u_{1} \\ \vdots \\ u_{n} \end{pmatrix}$ un vecteur de $R^{n}$. On l'appelle vecteur colonne et on considère naturellement u comme une matrice de taille $n \times 1$. Parfois, on rencontre aussi des vecteurs lignes : on peut voir le vecteur u comme une matrice $1 \times n$, de la forme $(u_{1}, \ldots, u_{n})$. En fait, le vecteur ligne correspondant à u est le transposé $u^{T}$ du vecteur colonne u.

Les opérations de somme et de produit par un scalaire définies ci-dessus pour les vecteurs coïncident parfaitement avec les opérations définies sur les matrices :

$$
u + v = \left( \begin{array}{c} u_{1} \\ \vdots \\ u_{n} \end{array} \right) + \left( \begin{array}{c} v_{1} \\ \vdots \\ v_{n} \end{array} \right) = \left( \begin{array}{c} u_{1} + v_{1} \\ \vdots \\ u_{n} + v_{n} \end{array} \right) \qquad \text {et} \qquad \lambda u = \lambda \left( \begin{array}{c} u_{1} \\ \vdots \\ u_{n} \end{array} \right) = \left( \begin{array}{c} \lambda u_{1} \\ \vdots \\ \lambda u_{n} \end{array} \right).
$$

### 1.3. Produit scalaire

Soient $u = \begin{pmatrix} u_{1} \\ \vdots \\ u_{n} \end{pmatrix}$ et $v = \begin{pmatrix} v_{1} \\ \vdots \\ v_{n} \end{pmatrix}$ deux vecteurs de $R^{n}$. On définit leur produit scalaire par

$$
\left< u \mid v \right> = u_{1} v_{1} + u_{2} v_{2} + \dots + u_{n} v_{n}.
$$

## L10 p. 15, lignes 174-587
Vidéo ■ partie 4. Sous-espace vectoriel (milieu)
Vidéo ■ partie 5. Sous-espace vectoriel (fin)
Vidéo ■ partie 6. Application linéaire (début)
Vidéo ■ partie 7. Application linéaire (milieu)
Vidéo ■ partie 8. Application linéaire (fin)
Fiche d'exercices ♦ Espaces vectoriels
Fiche d'exercices ♦ Applications linéaires

La notion d'espace vectoriel est une structure fondamentale des mathématiques modernes. Il s'agit de dégager les propriétés communes que partagent des ensembles pourtant très différents. Par exemple, on peut additionner deux vecteurs du plan, et aussi multiplier un vecteur par un réel (pour l'agrandir ou le rétrécir). Mais on peut aussi additionner deux fonctions, ou multiplier une fonction par un réel. Même chose avec les polynômes, les matrices,... Le but est d'obtenir des théorèmes généraux qui s'appliqueront aussi bien aux vecteurs du plan, de l'espace, aux espaces de fonctions, aux polynômes, aux matrices,... La contrepartie de cette grande généralité de situations est que la notion d'espace vectoriel est difficile à appréhender et vous demandera une quantité conséquente de travail! Il est bon d'avoir d'abord étudié le chapitre « L'espace vectoriel $R^{n}$ ».

### 1. Espace vectoriel (début)

Dans ce chapitre, K désigne un corps. Dans la plupart des exemples, ce sera le corps des réels R.

### 1.1. Définition d'un espace vectoriel

Un espace vectoriel est un ensemble formé de vecteurs, de sorte que l'on puisse additionner (et soustraire) deux vecteurs u, v pour en former un troisième $u + v$ (ou u - v) et aussi afin que l'on puisse multiplier chaque vecteur u d'un facteur $\lambda$ pour obtenir un vecteur $\lambda \cdot u$. Voici la définition formelle :

### Définition 1.

Un K-espace vectoriel est un ensemble non vide E muni :

- d'une loi de composition interne, c'est-à-dire d'une application de $E \times E$ dans $E$ :

$$
\begin{array}{r c l} {E \times E} & {\to} & {E} \\ {(u, v)} & {\mapsto} & {u + v} \end{array}
$$

<!-- p. 16 -->
- d'une loi de composition externe, c'est-à-dire d'une application de $\mathbb{K} \times E$ dans $E$ :

$$
\begin{array}{r c l} \mathbb {K} \times E & \to & E \\ (\lambda , u) & \mapsto & \lambda \cdot u \end{array}
$$

qui vérifient les propriétés suivantes :

1. $u + v = v + u$ (pour tous $u, v \in E$ )

2. $u + (v + w) = (u + v) + w$ (pour tous $u, v, w \in E$ )

3. Il existe un élément neutre $0_{E} \in E$ tel que $u + 0_{E} = u$ (pour tout $u \in E$ )

4. Tout $u \in E$ admet un symétrique $u'$ tel que $u + u' = 0_E$. Cet élément $u'$ est noté $-u$.

5. $1 \cdot u = u$ (pour tout $u \in E$ )

6. $\lambda\cdot(\mu\cdot u)=(\lambda\mu)\cdot u$ (pour tous $\lambda,\mu\in K,u\in E$ )

7. $\lambda \cdot (u + v) = \lambda \cdot u + \lambda \cdot v$ (pour tous $\lambda \in \mathbb{K}$, $u, v \in E$ )

8. $(\lambda + \mu) \cdot u = \lambda \cdot u + \mu \cdot u$ (pour tous $\lambda, \mu \in K, u \in E$ )

Nous reviendrons en détail sur chacune de ces propriétés juste après des exemples.

### 1.2. Premiers exemples

Exemple 1 (Le R-espace vectoriel $\mathbb{R}^2$ ).

Posons $\mathbb{K} = \mathbb{R}$ et $E = \mathbb{R}^2$. Un élément $u \in E$ est donc un couple $(x, y)$ avec $x$ élément de $\mathbb{R}$ et $y$ élément de $\mathbb{R}$. Ceci s'écrit

$$
\mathbb {R}^{2} = \left\{(x, y) \mid x \in \mathbb {R}, y \in \mathbb {R} \right\}.
$$

- Définition de la loi interne. Si $(x, y)$ et $(x', y')$ sont deux éléments de $\mathbb{R}^2$, alors :

$$
(x, y) + (x^{\prime}, y^{\prime}) = (x + x^{\prime}, y + y^{\prime}).
$$

- Définition de la loi externe. Si $\lambda$ est un réel et $(x, y)$ est un élément de $\mathbb{R}^2$, alors :

$$
\lambda \cdot (x, y) = (\lambda x, \lambda y).
$$

L'élément neutre de la loi interne est le vecteur nul $(0,0)$. Le symétrique de $(x,y)$ est $(-x,-y)$, que l'on note aussi $-(x,y)$.

![Figure](figures/ev-dim-finie-appli-3-p16-1.jpg)

L'exemple suivant généralise le précédent. C'est aussi le bon moment pour lire ou relire le chapitre « L'espace vectoriel $R^{n}$ ».

<!-- p. 17 -->
Exemple 2 (Le R-espace vectoriel $\mathbb{R}^n$ ).

Soit n un entier supérieur ou égal à 1. Posons K = R et $E = R^{n}$. Un élément $u \in E$ est donc un n-uplet $(x_{1}, x_{2}, \ldots, x_{n})$ avec $x_{1}, x_{2}, \ldots, x_{n}$ des éléments de R.

- Définition de la loi interne. Si $(x_{1},\ldots ,x_{n})$ et $(x_1',\dots,x_n')$ sont deux éléments de $\mathbb{R}^n$, alors :

$$
(x_{1}, \ldots , x_{n}) + (x_{1}^{\prime}, \ldots , x_{n}^{\prime}) = (x_{1} + x_{1}^{\prime}, \ldots , x_{n} + x_{n}^{\prime}).
$$

- Définition de la loi externe. Si $\lambda$ est un réel et $(x_{1},\ldots,x_{n})$ est un élément de $\mathbb{R}^{n}$, alors :

$$
\lambda \cdot (x_{1}, \ldots , x_{n}) = (\lambda x_{1}, \ldots , \lambda x_{n}).
$$

L'élément neutre de la loi interne est le vecteur nul $(0,0,\ldots,0)$. Le symétrique de $(x_{1},\ldots,x_{n})$ est $(-x_{1},\ldots,-x_{n})$, que l'on note $-(x_{1},\ldots,x_{n})$.

De manière analogue, on peut définir le C-espace vectoriel $C^{n}$, et plus généralement le K-espace vectoriel $K^{n}$.

### Exemple 3.

Tout plan passant par l'origine dans $\mathbb{R}^3$ est un espace vectoriel (par rapport aux opérations habituelles sur les vecteurs). Soient $\mathbb{K} = \mathbb{R}$ et $E = \mathcal{P}$ un plan passant par l'origine. Le plan admet une équation de la forme :

$$
a x + b y + c z = 0
$$

où a, b et c sont des réels non tous nuls.

![Figure](figures/ev-dim-finie-appli-3-p17-1.jpg)

Un élément $u \in E$ est donc un triplet (noté ici comme un vecteur colonne) $\left( \begin{array}{c}x\\ y\\ z \end{array} \right)$ tel que $ax + by + cz = 0$. Soient $\left( \begin{array}{c}x\\ y\\ z \end{array} \right)$ et $\left( \begin{array}{c}x^{\prime}\\ y^{\prime}\\ z^{\prime} \end{array} \right)$ deux éléments de $\mathcal{P}$. Autrement dit,

$$
\begin{array}{r l r} {a x + b y + c z} & = & 0, \\ {\mathrm{et}} & {a x^{\prime} + b y^{\prime} + c z^{\prime}} & = & 0. \end{array}
$$

Alors $\left( \begin{array}{c}x + x^{\prime}\\ y + y^{\prime}\\ z + z^{\prime} \end{array} \right)$ est aussi dans $\mathcal{P}$ car on a bien:

$$
a (x + x^{\prime}) + b (y + y^{\prime}) + c (z + z^{\prime}) = 0.
$$

Les autres propriétés sont aussi faciles à vérifier : par exemple l'élément neutre est $\begin{pmatrix}0\\0\\0\end{pmatrix}$ ; et si $\begin{pmatrix}x\\y\\z\end{pmatrix}$ appartient à P, alors $ax + by + cz = 0$, que l'on peut réécrire $a(-x) + b(-y) + c(-z) = 0$ et ainsi $-\begin{pmatrix}x\\y\\z\end{pmatrix}$ appartient à P.

Attention! Un plan ne contenant pas l'origine n'est pas un espace vectoriel, car justement il ne contient pas le vecteur nul $\left( \begin{array}{c}0\\ 0\\ 0 \end{array} \right)$.

### 1.3. Terminologie et notations

Rassemblons les définitions déjà vues.

- On appelle les éléments de $E$ des vecteurs. Au lieu de $\mathbb{K}$ -espace vectoriel, on dit aussi espace vectoriel sur $\mathbb{K}$.

- Les éléments de $\mathbb{K}$ seront appelés des scalaires.

- L'élément neutre $0_E$ s'appelle aussi le vecteur nul. Il ne doit pas être confondu avec l'élément 0 de $\mathbb{K}$. Lorsqu'il n'y aura pas de risque de confusion, $0_E$ sera aussi noté 0.

<!-- p. 18 -->
- Le symétrique $-u$ d'un vecteur $u \in E$ s'appelle aussi l'opposé.

- La loi de composition interne sur $E$ (notée usuellement +) est appelée couramment l'addition et $u + u'$ est appelée somme des vecteurs $u$ et $u'$.

- La loi de composition externe sur $E$ est appelée couramment multiplication par un scalaire. La multiplication du vecteur $u$ par le scalaire $\lambda$ sera souvent notée simplement $\lambda u$, au lieu de $\lambda \cdot u$.

Somme de n vecteurs. Il est possible de définir, par récurrence, l'addition de n vecteurs, $n \geqslant 2$. La structure d'espace vectoriel permet de définir l'addition de deux vecteurs (et initialise le processus). Si maintenant la somme de n - 1 vecteurs est définie, alors la somme de n vecteurs $v_{1}, v_{2}, \ldots, v_{n}$ est définie par

$$
\nu_{1} + \nu_{2} + \dots + \nu_{n} = (\nu_{1} + \nu_{2} + \dots + \nu_{n - 1}) + \nu_{n}.
$$

L'associativité de la loi + nous permet de ne pas mettre de parenthèses dans la somme $v_{1} + v_{2} + \cdots + v_{n}$. On notera $v_{1} + v_{2} + \cdots + v_{n} = \sum_{i=1}^{n} v_{i}$.

Mini-exercices.

1. Vérifier les 8 axiomes qui font de $\mathbb{R}^3$ un $\mathbb{R}$ -espace vectoriel.

2. Idem pour une droite $\mathcal{D}$ de $\mathbb{R}^3$ passant par l'origine définie par $\left\{ \begin{array}{rcl}ax + by + cz & = & 0\\ a'x + b'y + c'z & = & 0. \end{array} \right.$.

3. Justifier que les ensembles suivants ne sont pas des espaces vectoriels: $\{(x,y) \in \mathbb{R}^2 \mid xy = 0\}$ ; $\{(x,y) \in \mathbb{R}^2 \mid x = 1\}$ ; $\{(x,y) \in \mathbb{R}^2 \mid x \geqslant 0 \text{ et } y \geqslant 0\}$ ; $\{(x,y) \in \mathbb{R}^2 \mid -1 \leqslant x \leqslant 1 \text{ et } -1 \leqslant y \leqslant 1\}$.

4. Montrer par récurrence que si les $v_{i}$ sont des éléments d'un K-espace vectoriel E, alors pour tous $\lambda_{i} \in K : \lambda_{1}v_{1} + \lambda_{2}v_{2} + \cdots + \lambda_{n}v_{n} \in E$.

### 2. Espace vectoriel (fin)

### 2.1. Détail des axiomes de la définition

Revenons en détail sur la définition d'un espace vectoriel. Soit donc $E$ un $\mathbb{K}$ -espace vectoriel. Les éléments de $E$ seront appelés des vecteurs. Les éléments de $\mathbb{K}$ seront appelés des scalaires.
Loi interne.

La loi de composition interne dans $E$, c'est une application de $E \times E$ dans $E$ :

$$
\begin{array}{r c l}E \times E&\rightarrow&E\\(u, v)&\mapsto&u + v\end{array}
$$

C'est-à-dire qu'à partir de deux vecteurs $u$ et $v$ de $E$, on nous en fournit un troisième, qui sera noté $u + v$. La loi de composition interne dans $E$ et la somme dans $\mathbb{K}$ seront toutes les deux notées +, mais le contexte permettra de déterminer aisément de quelle loi il s'agit.

Loi externe.

La loi de composition externe, c'est une application de $\mathbb{K} \times E$ dans $E$ :

$$
\begin{array}{r c l} \mathbb {K} \times E & \to & E \\ (\lambda , u) & \mapsto & \lambda \cdot u \end{array}
$$

C'est-à-dire qu'à partir d'un scalaire $\lambda \in \mathbb{K}$ et d'un vecteur $u \in E$, on nous fournit un autre vecteur, qui sera noté $\lambda \cdot u$.

Axiomes relatifs à la loi interne.

1. Commutativité. Pour tous $u, v \in E$, $u + v = v + u$. On peut donc additionner des vecteurs dans l'ordre que l'on souhaite.

<!-- p. 19 -->
2. Associativité. Pour tous $u, v, w \in E$, on a $u + (v + w) = (u + v) + w$. Conséquence : on peut « oublier » les parenthèses et noter sans ambiguïté $u + v + w$.

3. Il existe un élément neutre, c'est-à-dire qu'il existe un élément de E, noté $0_{E}$, vérifiant : pour tout $u \in E$, $u + 0_{E} = u$ (et on a aussi $0_{E} + u = u$ par commutativité). Cet élément $0_{E}$ s'appelle aussi le vecteur nul.

4. Tout élément $u$ de $E$ admet un symétrique (ou opposé), c'est-à-dire qu'il existe un élément $u'$ de $E$ tel que $u + u' = 0_E$ (et on a aussi $u' + u = 0_E$ par commutativité). Cet élément $u'$ de $E$ est noté $-u$.

### Proposition 1.

- S'il existe un élément neutre $0_E$ vérifiant l'axiome (3) ci-dessus, alors il est unique.

- Soit $u$ un élément de $E$. S'il existe un élément symétrique $u'$ de $E$ vérifiant l'axiome (4), alors il est unique.

### Démonstration.

- Soient $0_{E}$ et $0_{E}^{\prime}$ deux éléments vérifiant la définition de l'élément neutre. On a alors, pour tout élément $u$ de $E$ :

$$
u + 0_{E} = 0_{E} + u = u \qquad \mathrm{et} \qquad u + 0_{E}^{\prime} = 0_{E}^{\prime} + u = u
$$

— Alors, la première propriété utilisée avec $u = 0_E'$ donne $0_E' + 0_E = 0_E + 0_E' = 0_E'$.

— La deuxième propriété utilisée avec $u = 0_{E}$ donne $0_{E} + 0_{F}^{\prime} = 0_{E}^{\prime} + 0_{E} = 0_{E}$.

— En comparant ces deux résultats, il vient $0_E = 0_F'$.

- Supposons qu'il existe deux symétriques de $u$ notés $u'$ et $u''$. On a :

$$
u + u^{\prime} = u^{\prime} + u = 0_{E} \qquad \mathrm{et} \qquad u + u^{\prime \prime} = u^{\prime \prime} + u = 0_{E}.
$$

Calculons $u' + (u + u'')$ de deux façons différentes, en utilisant l'associativité de la loi + et les relations précédentes.

$$
- u^{\prime} + (u + u^{\prime \prime}) = u^{\prime} + 0_{E} = u^{\prime}
$$

$$
- u^{\prime} + (u + u^{\prime \prime}) = (u^{\prime} + u) + u^{\prime \prime} = 0_{E} + u^{\prime \prime} = u^{\prime \prime}
$$

— On en déduit $u' = u''$.

### Remarque.

Les étudiants connaissant la théorie des groupes reconnaîtront, dans les quatre premiers axiomes ci-dessus, les axiomes caractérisant un groupe commutatif.

Axiomes relatifs à la loi externe.

5. Soit 1 l'élément neutre de la multiplication de K. Pour tout élément u de E, on a

$$
1 \cdot u = u.
$$

6. Pour tous éléments $\lambda$ et $\mu$ de K et pour tout élément u de E, on a

$$
\lambda \cdot (\mu \cdot u) = (\lambda \times \mu) \cdot u.
$$

Axiomes liant les deux lois.

7. Distributivité par rapport à l'addition des vecteurs. Pour tout élément $\lambda$ de $\mathbb{K}$ et pour tous éléments $u$ et $v$ de $E$, on a

$$
\lambda \cdot (u + v) = \lambda \cdot u + \lambda \cdot v.
$$

8. Distributivité par rapport à l'addition des scalaires. Pour tous $\lambda$ et $\mu$ de $\mathbb{K}$ et pour tout élément $u$ de $E$, on a :

$$
(\lambda + \mu) \cdot u = \lambda \cdot u + \mu \cdot u.
$$

La loi interne et la loi externe doivent donc satisfaire ces huit axiomes pour que $(E, +, \cdot)$ soit un espace vectoriel sur K.

<!-- p. 20 -->
### 2.2. Exemples

Dans tous les exemples qui suivent, la vérification des axiomes se fait simplement et est laissée au soin des étudiants. Seules seront indiquées, dans chaque cas, les valeurs de l'élément neutre de la loi interne et du symétrique d'un élément.

Exemple 4 (L'espace vectoriel des fonctions de R dans R).

L'ensemble des fonctions $f:\mathbb{R}\longrightarrow\mathbb{R}$ est noté $\mathcal{F}(\mathbb{R},\mathbb{R})$. Nous le munissons d'une structure de $\mathbb{R}$ -espace vectoriel de la manière suivante.

- Loi interne. Soient $f$ et $g$ deux éléments de $\mathcal{F}(\mathbb{R},\mathbb{R})$. La fonction $f + g$ est définie par :

$$
\forall x \in \mathbb {R} (f + g) (x) = f (x) + g (x)
$$

(où le signe + désigne la loi interne de $\mathcal{F}(\mathbb{R},\mathbb{R})$ dans le membre de gauche et l'addition dans $\mathbb{R}$ dans le membre de droite).

- Loi externe. Si $\lambda$ est un nombre réel et $f$ une fonction de $\mathcal{F}(\mathbb{R},\mathbb{R})$, la fonction $\lambda \cdot f$ est définie par l'image de tout réel $x$ comme suit :

$$
\forall x \in \mathbb {R} (\lambda \cdot f) (x) = \lambda \times f (x).
$$

(Nous désignons par $\cdot$ la loi externe de $\mathcal{F}(\mathbb{R},\mathbb{R})$ et par $\times$ la multiplication dans $\mathbb{R}$. Avec l'habitude on oubliera les signes de multiplication: $(\lambda f)(x) = \lambda f(x)$ .)

- Élément neutre. L'élément neutre pour l'addition est la fonction nulle, définie par :

$$
\forall x \in \mathbb {R} f (x) = 0.
$$

On peut noter cette fonction $0_{\mathcal{F}(\mathbb{R},\mathbb{R})}$.

- Symétrique. Le symétrique de l'élément $f$ de $\mathcal{F}(\mathbb{R},\mathbb{R})$ est l'application $g$ de $\mathbb{R}$ dans $\mathbb{R}$ définie par :

$$
\forall x \in \mathbb {R} \quad g (x) = -f (x).
$$

Le symétrique de $f$ est noté $-f$.

Exemple 5 (Le R-espace vectoriel des suites réelles).

On note $\mathcal{S}$ l'ensemble des suites réelles $(u_n)_{n\in \mathbb{N}}$. Cet ensemble peut être vu comme l'ensemble des applications de $\mathbb{N}$ dans $\mathbb{R}$ ; autrement dit $\mathcal{S} = \mathcal{F}(\mathbb{N},\mathbb{R})$.

- Loi interne. Soient $u = (u_n)_{n \in \mathbb{N}}$ et $v = (v_n)_{n \in \mathbb{N}}$ deux suites appartenant à $\mathscr{S}$. La suite $u + v$ est la suite $w = (w_n)_{n \in \mathbb{N}}$ dont le terme général est défini par

$$
\forall n \in \mathbb {N} w_{n} = u_{n} + v_{n}
$$

(où $u_{n} + v_{n}$ désigne la somme de $u_{n}$ et de $v_{n}$ dans $\mathbb{R}$ ).

- Loi externe. Si $\lambda$ est un nombre réel et $u = (u_n)_{n \in \mathbb{N}}$ un élément de $\mathcal{S}$, $\lambda \cdot u$ est la suite $v = (v_n)_{n \in \mathbb{N}}$ définie par

$$
\forall n \in \mathbb {N} v_{n} = \lambda \times u_{n}
$$

où × désigne la multiplication dans R.

- Élément neutre. L'élément neutre de la loi interne est la suite dont tous les termes sont nuls.

- Symétrique. Le symétrique de la suite $u = (u_n)_{n \in \mathbb{N}}$ est la suite $u' = (u_n')_{n \in \mathbb{N}}$ définie par :

$$
\forall n \in \mathbb {N} u_{n}^{\prime} = -u_{n}.
$$

Elle est notée -u.

Exemple 6 (Les matrices).

L'ensemble $M_{n,p}(\mathbb{R})$ des matrices à n lignes et p colonnes à coefficients dans R est muni d'une structure de R-espace vectoriel. La loi interne est l'addition de deux matrices. La loi externe est la multiplication d'une matrice par un scalaire. L'élément neutre pour la loi interne est la matrice nulle (tous les coefficients sont nuls). Le symétrique de la matrice $A = (a_{i,j})$ est la matrice $(-a_{i,j})$. De même, l'ensemble $M_{n,p}(\mathbb{K})$ des matrices à coefficients dans K est un K-espace vectoriel.

Autres exemples :

<!-- p. 21 -->
1. L'espace vectoriel $\mathbb{R}[X]$ des polynômes $P(X)=a_{n}X^{n}+\cdots+a_{2}X^{2}+a_{1}X+a_{0}$. L'addition est l'addition de deux polynômes $P(X)+Q(X)$, la multiplication par un scalaire $\lambda\in\mathbb{R}$ est $\lambda\cdot P(X)$. L'élément neutre est le polynôme nul. L'opposé de $P(X)$ est $-P(X)$.

2. L'ensemble des fonctions continues de $\mathbb{R}$ dans $\mathbb{R}$ ; l'ensemble des fonctions dérivables de $\mathbb{R}$ dans $\mathbb{R},\ldots$

3. C est un R-espace vectoriel : addition $z + z'$ de deux nombres complexes, multiplication $\lambda z$ par un scalaire $\lambda \in R$. L'élément neutre est le nombre complexe 0 et le symétrique du nombre complexe z est -z.

### 2.3. Règles de calcul

Proposition 2.

Soit $E$ un espace vectoriel sur un corps $\mathbb{K}$. Soient $u \in E$ et $\lambda \in \mathbb{K}$. Alors on $a$ :

1. $0 \cdot u = 0_{E}$

2. $\lambda \cdot 0_{E} = 0_{E}$

3. $(-1)\cdot u = -u$

4. $\lambda\cdot u=0_{E}\iff\lambda=0\quad ou\quad u=0_{E}$

L'opération qui à $(u,v)$ associe $u+(-v)$ s'appelle la soustraction. Le vecteur $u+(-v)$ est noté u-v. Les propriétés suivantes sont satisfaites : $\lambda(u-v)=\lambda u-\lambda v$ et $(\lambda-\mu)u=\lambda u-\mu u$.

Démonstration. Les démonstrations des propriétés sont des manipulations sur les axiomes définissant les espaces vectoriels.

1. • Le point de départ de la démonstration est l'égalité dans K : 0 + 0 = 0.

- D'où, pour tout vecteur de $E$, l'égalité $(0+0)\cdot u=0\cdot u$.

- Donc, en utilisant la distributivité de la loi externe par rapport à la loi interne et la définition de l'élément neutre, on obtient $0 \cdot u + 0 \cdot u = 0 \cdot u$. On peut rajouter l'élément neutre dans le terme de droite, pour obtenir : $0 \cdot u + 0 \cdot u = 0 \cdot u + 0_E$.

- En ajoutant $-(0 \cdot u)$ de chaque côté de l'égalité, on obtient: $0 \cdot u = 0_E$.

2. La preuve est semblable en partant de l'égalité $0_{E} + 0_{E} = 0_{E}$.

3. Montrer $(-1) \cdot u = -u$ signifie exactement que $(-1) \cdot u$ est le symétrique de $u$, c'est-à-dire vérifie $u + (-1) \cdot u = 0_E$. En effet :

$$
u + (-1) \cdot u = 1 \cdot u + (-1) \cdot u = (1 + (-1)) \cdot u = 0 \cdot u = 0_{E}.
$$

4. On sait déjà que si $\lambda = 0$ ou $u = 0_{E}$, alors les propriétés précédentes impliquent $\lambda \cdot u = 0_{E}$.

Pour la réciproque, soient $\lambda\in\mathbb{K}$ un scalaire et $u\in E$ un vecteur tels que $\lambda\cdot u=0_{E}$.

Supposons $\lambda$ différent de 0. On doit alors montrer que $u = 0_{E}$.

- Comme $\lambda \neq 0$, alors $\lambda$ est inversible pour le produit dans le corps $\mathbb{K}$. Soit $\lambda^{-1}$ son inverse.

- En multipliant par $\lambda^{-1}$ les deux membres de l'égalité $\lambda \cdot u = 0_E$, il vient: $\lambda^{-1} \cdot (\lambda \cdot u) = \lambda^{-1} \cdot 0_E$.

- D'où en utilisant les propriétés de la multiplication par un scalaire $(\lambda^{-1} \times \lambda) \cdot u = 0_E$ et donc $1 \cdot u = 0_E$.

- D'où $u = 0_{E}$.

### Mini-exercices.

1. Justifier si les objets suivants sont des espaces vectoriels.

(a) L'ensemble des fonctions réelles sur [0, 1], continues, positives ou nulles, pour l'addition et le produit par un réel.

## L10 p. 25, lignes 761-862
7. $\{f\in \mathcal{F}(\mathbb{R},\mathbb{R})\mid f(1) = 0\}$

8. $\{f\in \mathcal{F}(\mathbb{R},\mathbb{R})\mid f$ est croissante $\}$

9. $\left\{(u_n)_{n\in \mathbb{N}}\mid (u_n)\text{tend vers} 0\right\}$

### 4. Sous-espace vectoriel (milieu)

### 4.1. Combinaisons linéaires

Définition 3.

Soit $n \geqslant 1$ un entier, soient $v_{1}, v_{2}, \ldots, v_{n}$, $n$ vecteurs d'un espace vectoriel $E$. Tout vecteur de la forme

$$
u = \lambda_{1} v_{1} + \lambda_{2} v_{2} + \dots + \lambda_{n} v_{n}
$$

(où $\lambda_1, \lambda_2, \ldots, \lambda_n$ sont des éléments de $\mathbb{K}$ ) est appelé combinaison linéaire des vecteurs $v_1, v_2, \ldots, v_n$. Les scalaires $\lambda_1, \lambda_2, \ldots, \lambda_n$ sont appelés coefficients de la combinaison linéaire.

Remarque : Si n = 1, alors $u = \lambda_{1} v_{1}$ et on dit que u est colinéaire à $v_{1}$.

Exemple 11.

1. Dans le R-espace vectoriel $R^{3}$, (3,3,1) est combinaison linéaire des vecteurs (1,1,0) et (1,1,1) car on a l'égalité

$$
(3, 3, 1) = 2 (1, 1, 0) + (1, 1, 1).
$$

<!-- p. 26 -->
2. Dans le R-espace vectoriel $R^{2}$, le vecteur $u = (2,1)$ n'est pas colinéaire au vecteur $v_{1} = (1,1)$ car s'il l'était, il existerait un réel $\lambda$ tel que $u = \lambda v_{1}$, ce qui équivaudrait à l'égalité $(2,1) = (\lambda, \lambda)$.

3. Soit $E = \mathcal{F}(\mathbb{R},\mathbb{R})$ l'espace vectoriel des fonctions réelles. Soient $f_0, f_1, f_2$ et $f_3$ les fonctions définies par :

$$
\forall x \in \mathbb {R} f_{0} (x) = 1, f_{1} (x) = x, f_{2} (x) = x^{2}, f_{3} (x) = x^{3}.
$$

Alors la fonction f définie par

$$
\forall x \in \mathbb {R} f (x) = x^{3} - 2 x^{2} - 7 x - 4
$$

est combinaison linéaire des fonctions $f_{0}, f_{1}, f_{2}, f_{3}$ puisque l'on a l'égalité

$$
f = f_{3} - 2 f_{2} - 7 f_{1} - 4 f_{0}.
$$

4. Dans $M_{2,3}(\mathbb{R})$, on considère $A=\begin{pmatrix}1&1&3\\0&-1&4\end{pmatrix}$. On peut écrire A naturellement sous la forme suivante d'une combinaison linéaire de matrices élémentaires (des zéros partout, sauf un 1):

$$
A = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 0 & 0 \end{array} \right) + \left( \begin{array}{ccc} 0 & 1 & 0 \\ 0 & 0 & 0 \end{array} \right) + 3 \left( \begin{array}{ccc} 0 & 0 & 1 \\ 0 & 0 & 0 \end{array} \right) - \left( \begin{array}{ccc} 0 & 0 & 0 \\ 0 & 1 & 0 \end{array} \right) + 4 \left( \begin{array}{ccc} 0 & 0 & 0 \\ 0 & 0 & 1 \end{array} \right).
$$

Voici deux exemples plus compliqués.

Exemple 12.

Soient $u = \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}$ et $v = \begin{pmatrix} 6 \\ 4 \\ 2 \end{pmatrix}$ deux vecteurs de $\mathbb{R}^3$. Montrons que $w = \begin{pmatrix} 9 \\ 2 \\ 7 \end{pmatrix}$ est combinaison linéaire de $u$ et $v$. On cherche donc $\lambda$ et $\mu$ tels que $w = \lambda u + \mu v$ :

$$
\left( \begin{array}{c} 9 \\ 2 \\ 7 \end{array} \right) = \lambda \left( \begin{array}{c} 1 \\ 2 \\ -1 \end{array} \right) + \mu \left( \begin{array}{c} 6 \\ 4 \\ 2 \end{array} \right) = \left( \begin{array}{c} \lambda \\ 2 \lambda \\ -\lambda \end{array} \right) + \left( \begin{array}{c} 6 \mu \\ 4 \mu \\ 2 \mu \end{array} \right) = \left( \begin{array}{c} \lambda + 6 \mu \\ 2 \lambda + 4 \mu \\ -\lambda + 2 \mu \end{array} \right).
$$

On a donc

$$
\left\{ \begin{array}{r c l} 9 & = & \lambda + 6 \mu \\ 2 & = & 2 \lambda + 4 \mu \\ 7 & = & -\lambda + 2 \mu . \end{array} \right.
$$

Une solution de ce système est $(\lambda = -3, \mu = 2)$, ce qui implique que w est combinaison linéaire de u et v. On vérifie que l'on a bien

$$
\left( \begin{array}{c} 9 \\ 2 \\ 7 \end{array} \right) = -3 \left( \begin{array}{c} 1 \\ 2 \\ -1 \end{array} \right) + 2 \left( \begin{array}{c} 6 \\ 4 \\ 2 \end{array} \right).
$$

Exemple 13.

Soient $u = \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}$ et $v = \begin{pmatrix} 6 \\ 4 \\ 2 \end{pmatrix}$. Montrons que $w = \begin{pmatrix} 4 \\ -1 \\ 8 \end{pmatrix}$ n'est pas une combinaison linéaire de $u$ et $v$. L'égalité

$$
\left( \begin{array}{c} 4 \\ -1 \\ 8 \end{array} \right) = \lambda \left( \begin{array}{c} 1 \\ 2 \\ -1 \end{array} \right) + \mu \left( \begin{array}{c} 6 \\ 4 \\ 2 \end{array} \right)
$$

équivaut au système

$$
\left\{ \begin{array}{r c l} 4 & = & \lambda + 6 \mu \\ -1 & = & 2 \lambda + 4 \mu \\ 8 & = & -\lambda + 2 \mu . \end{array} \right.
$$

Or ce système n'a aucune solution. Donc il n'existe pas $\lambda, \mu \in \mathbb{R}$ tels que $w = \lambda u + \mu v$.

### 4.2. Caractérisation d'un sous-espace vectoriel

Théorème 3 (Caractérisation d'un sous-espace par la notion de combinaison linéaire).

Soient E un K-espace vectoriel et F une partie non vide de E. F est un sous-espace vectoriel de E si et seulement si

$$

## L10 p. 45, lignes 1254-1278
Les espaces vectoriels qui sont engendrés par un nombre fini de vecteurs sont appelés espaces vectoriels de dimension finie. Pour ces espaces, nous allons voir comment calculer une base, c'est-à-dire une famille minimale de vecteurs qui engendrent tout l'espace. Le nombre de vecteurs dans une base s'appelle la dimension et nous verrons comment calculer la dimension des espaces et des sous-espaces.

### 1. Famille libre

### 1.1. Combinaison linéaire (rappel)

Soit E un K-espace vectoriel.

Définition 1.

Soient $v_1, v_2, \ldots, v_p, p \geqslant 1$ vecteurs d'un espace vectoriel $E$. Tout vecteur de la forme

$$
u = \lambda_{1} v_{1} + \lambda_{2} v_{2} + \dots + \lambda_{p} v_{p}
$$

(où $\lambda_1, \lambda_2, \ldots, \lambda_p$ sont des éléments de $\mathbb{K}$ ) est appelé combinaison linéaire des vecteurs $v_1, v_2, \ldots, v_p$. Les scalaires $\lambda_1, \lambda_2, \ldots, \lambda_p$ sont appelés coefficients de la combinaison linéaire.

### 1.2. Définition

Définition 2.

Une famille $\{v_{1}, v_{2}, \ldots, v_{p}\}$ de E est une famille libre ou linéairement indépendante si toute combinaison linéaire nulle

$$

## L11 p. 1, lignes 22-209
<!-- p. 2 -->
Dans tout ce chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$.

### I Espaces vectoriels

### 1 Définition et premières propriétés

### Définition 1

Soit E un ensemble muni d'une loi de composition interne notée + et d'une application, appelée loi externe :

$$
\begin{array}{ccc} \mathbb {K} \times E & \longrightarrow & E \\ (\lambda , x) & \longmapsto & \lambda \cdot x. \end{array}
$$

On dit que $(E, +, \cdot)$ est un espace vectoriel sur K, ou un K-espace vectoriel, si :

- $(E, +)$ est un groupe commutatif;

- pour tout $(x,y)\in E^{2}$, et pour tout $(\lambda ,\mu)\in \mathbb{K}^2$, on a :

$$
(1) 1 \cdot x = x
$$

$$
(3) (\lambda + \mu) \cdot x = \lambda \cdot x + \mu \cdot x
$$

$$
(2) \lambda \cdot (\mu \cdot x) = (\lambda \mu) \cdot x
$$

$$
(4) \lambda \cdot (x + y) = \lambda \cdot x + \lambda \cdot y.
$$

On appelle alors vecteurs les éléments de E et scalaires les éléments de K.

### Remarques

- Un espace vectoriel $E$ étant en particulier un groupe, il n'est pas vide : il contient toujours un élément neutre pour la loi +, que l'on appelle le vecteur nul noté $0_E$.

- Les propriétés (3) et (4) signifient qu'étant donné $x_0 \in E$ et $\lambda_0 \in \mathbb{K}$, les applications :

$$
\begin{array}{ccc} \mathbb {K} & \longrightarrow & E \\ \lambda & \longmapsto & \lambda \cdot x_{0} \end{array} \qquad \text {et} \qquad \begin{array}{ccc} E & \longrightarrow & E \\ x & \longmapsto & \lambda_{0} \cdot x \end{array}
$$

sont des morphismes de groupes.

- Lorsque la loi interne et la loi externe sont évidentes, ou données par l'usage, on parle plus simplement du $\mathbb{K}$ -espace vectoriel $E$ plutôt que du $\mathbb{K}$ -espace vectoriel $(E, +, \cdot)$.

<!-- p. 3 -->
Dans toute la suite de ce chapitre, on considère un $\mathbb{K}$ -espace vectoriel $(E, +, \cdot)$.

Proposition 1

Pour $\lambda \in \mathbb{K}$ et $x \in E$, on a:

(i) $0_{\mathbb{K}} \cdot x = 0_E$ et $\lambda \cdot 0_E = 0_E$;

(ii) $\lambda \cdot (-x) = -(\lambda \cdot x) = (-\lambda) \cdot x$.

Démonstration. Conséquence du fait qu'étant donné $x_0 \in E$ et $\lambda_0 \in \mathbb{K}$, les applications :

$$
\begin{array}{ccc} \mathbb {K} & \longrightarrow & E \\ \lambda & \longmapsto & \lambda \cdot x_{0} \end{array} \qquad \text {et} \qquad \begin{array}{ccc} E & \longrightarrow & E \\ x & \longmapsto & \lambda_{0} \cdot x \end{array}
$$

sont des morphismes de groupes.

### Proposition 2

Pour $\lambda\in\mathbb{K}$ et $x\in E$, on a :

$$
\lambda \cdot x = 0_{E} \iff (\lambda = 0_{\mathbb {K}} \text { ou } x = 0_{E}).
$$

Démonstration. Le sens réciproque est assuré par le point (i) de la proposition précédente. Montrons le sens direct. Supposons $\lambda \cdot x = 0_E$ et $\lambda \neq 0_{\mathbb{K}}$. Comme $\mathbb{K}$ est un corps, le scalaire $\lambda$ est inversible et l'on a :

$$
x = 1 \cdot x = (\lambda^{-1} \lambda) \cdot x = \lambda^{-1} \cdot (\lambda \cdot x) = \lambda^{-1} \cdot 0_{E} = 0_{E}.
$$

### Notations

- Pour $\lambda \in \mathbb{K}$ et $x \in E$, on écrit souvent plus simplement $\lambda x$ au lieu de $\lambda \cdot x$.

- S'il n'y a pas d'ambiguïté, le vecteur nul de $E$ et le scalaire nul sont tous deux notés plus simplement 0 plutôt que $0_E$ et $0_{\mathbb{K}}$.

Nous adopterons ces notations simplifiées dans la suite.

### 2 Espaces vectoriels fondamentaux

Les exemples de cette section ne sont pas uniquement illustratifs ; ils font partie intégrante du cours et l'on pourra y faire référence.

- Le corps $\mathbb{K}$ muni de son addition et de sa multiplication, vue comme une loi externe, est un $\mathbb{K}$ -espace vectoriel. Ainsi, $\mathbb{R}$ est un $\mathbb{R}$ -espace vectoriel, et $\mathbb{C}$ est un $\mathbb{C}$ -espace vectoriel.

- L'ensemble $\mathbb{C}$ est aussi un $\mathbb{R}$ -espace vectoriel si on le munit de son addition et de la loi externe :

$$
\begin{array}{ccc} \mathbb {R} \times \mathbb {C} & \longrightarrow & \mathbb {C} \\ (\lambda , x) & \longmapsto & \lambda x. \end{array}
$$

- Pour $n \in \mathbb{N}^*$, l'ensemble $\mathbb{K}^n$ muni des lois :

$$
\begin{array}{c} (x_{1}, \ldots , x_{n}) + (y_{1}, \ldots , y_{n}) = (x_{1} + y_{1}, \ldots , x_{n} + y_{n}) \\ \lambda \cdot (x_{1}, \ldots , x_{n}) = (\lambda x_{1}, \ldots , \lambda x_{n}) \end{array}
$$

est un $\mathbb{K}$ -espace vectoriel. Pour le montrer, on peut vérifier les axiomes de la définition ou bien utiliser la proposition suivante, plus générale.

<!-- p. 4 -->
### Espace vectoriel produit

Proposition 3

Soit $n \in N^{*}$ et $E_{1}, \ldots, E_{n}$ des K-espaces vectoriels. Alors l'ensemble produit $E_{1} \times \cdots \times E_{n}$ muni des lois suivantes :

- l'addition définie par $(x_{1},\ldots ,x_{n}) + (y_{1},\ldots ,y_{n}) = (x_{1} + y_{1},\ldots ,x_{n} + y_{n})$

- la loi externe définie par $\lambda \cdot (x_1, \ldots, x_n) = (\lambda x_1, \ldots, \lambda x_n)$,

est un $\mathbb{K}$ -espace vectoriel appelé espace vectoriel produit $E_1 \times \cdots \times E_n$.

-Démonstration page 856-

Remarque En particulier, si E est un $\mathbb{K}$ -espace vectoriel, alors $E^{n}$ muni des lois produits est un $\mathbb{K}$ -espace vectoriel.

### Espaces de fonctions

Proposition 4

Étant donné un $\mathbb{K}$ -espace vectoriel $E$ et un ensemble $\Omega$, l'ensemble $E^{\Omega}$ des applications de $\Omega$ dans $E$ est un $\mathbb{K}$ -espace vectoriel pour les lois + et $\cdot$ définies par :

$$
\begin{array}{ccc} f + g: \Omega & \longrightarrow & E \\ t & \longmapsto & f (t) + g (t) \end{array} \qquad \text {et} \qquad \lambda \cdot f: \Omega \stackrel {{\longrightarrow}} {{t}} \stackrel {{E}} {{\longmapsto}} \lambda \cdot f (t).
$$

-Démonstration page 856\_

À l'aide de ce résultat, nous obtenons de nouveaux espaces vectoriels de référence.

- Étant donné un ensemble $\Omega$, l'ensemble $\mathbb{K}^{\Omega}$ des applications de $\Omega$ dans $\mathbb{K}$, muni de ses lois usuelles, est un $\mathbb{K}$ -espace vectoriel. C'est le cas, en particulier, de l'ensemble $\mathbb{K}^{\mathbb{N}}$ des suites à valeurs dans $\mathbb{K}$.

- L'ensemble $\mathcal{M}_{n,p}(\mathbb{K})$ des matrices de taille $(n,p)$ muni de l'addition et de la multiplication par un scalaire définies au chapitre 19 est un $\mathbb{K}$ -espace vectoriel. En effet, il s'agit de l'espace vectoriel $\mathbb{K}^{[1,n]\times[1,p]}$.

- Pour $n \in \mathbb{N}^*$, on retrouve que $E^{[1,n]} = E^n$ est un $\mathbb{K}$ -espace vectoriel.

Enfin, citons les deux espaces vectoriels suivants, pour lesquels il est aisé de vérifier les axiomes de la définition.

- L'ensemble $\mathbb{K}[X]$ des polynômes à coefficients dans $\mathbb{K}$, muni de la somme et de la multiplication par un scalaire, est un $\mathbb{K}$ -espace vectoriel.

- L'ensemble $\mathbb{K}(X)$ des fractions rationnelles à coefficients dans $\mathbb{K}$, muni de la somme et de la multiplication par un scalaire, est un $\mathbb{K}$ -espace vectoriel.

### 3 Combinaison linéaire

### Définition 2

Soit $n \in \mathbb{N}$ et $(x_{1},\ldots,x_{n})$ une famille finie de vecteurs de $E$. On dit qu'un vecteur $x \in E$ est une combinaison linéaire de la famille $(x_{1},\ldots,x_{n})$ s'il existe $(\lambda_{1},\ldots,\lambda_{n}) \in \mathbb{K}^{n}$ tel que :

Exo 22.1

$$
x = \sum_{k = 1}^{n} \lambda_{k} x_{k}.
$$

<!-- p. 5 -->
Terminologie On dit aussi que x est combinaison linéaire des vecteurs $x_{1},\ldots,x_{n}$. Remarque Si n=0 alors la famille est vide; toute combinaison linéaire de la famille vide est égale au vecteur nul.

Ex. 1. Dans le IR-espace vectoriel $\mathbb{R}^3$, le vecteur $x = (2, -3, -4)$ est une combinaison linéaire des vecteurs $x_1 = (1, 0, 1)$ et $x_2 = (0, 1, 2)$. En effet, on a $x = 2x_1 - 3x_2$.

Ex. 2. Dans $\mathbb{K}[X]$, un polynôme de degré au plus $n$ est une combinaison linéaire de la famille $(1, X, X^2, \ldots, X^n)$.

Ex. 3. Les fonctions ch et sh sont des combinaisons linéaires des fonctions $x \mapsto e^x$ et $x \mapsto e^{-x}$.

Plus généralement, si A est une famille quelconque d'éléments de E, éventuellement infinie, on peut définir la notion de combinaison linéaire d'éléments de A. Néanmoins, en algèbre linéaire, on ne considérera que des sommes finies. Ainsi, il est nécessaire de définir au préalable la notion de famille presque nulle.

Définition 3

Soit $(\lambda_i)_{i \in I}$ une famille de scalaires indexée par un ensemble $I$.

- On appelle support de la famille $(\lambda_i)_{i \in I}$ l'ensemble $\{j \in I : \lambda_j \neq 0\}$.

## L11 p. 25, lignes 1246-1312
- Dans le premier cas, $\mathcal{F} \cap \mathcal{G}$ est vide.

- Dans le deuxième, on a $\mathcal{F} \subset \mathcal{G}$. L'intersection est le sous-espace affine $\mathcal{F}$, qui est dirigé par une droite vectorielle. C'est donc une droite affine.

- Dans le troisième cas, $\mathcal{F} \cap \mathcal{G}$ est réduit à un point. Le sous-espace affine $\mathcal{F} \cap \mathcal{G}$ est donc dirigé par le sous-espace vectoriel $\{0\}$.

<!-- p. 26 -->
### Démonstrations

### Proposition 3

- Muni de l'addition, l'ensemble $E_1 \times \cdots \times E_n$ est un groupe commutatif en tant que groupe produit (cf. page 683).

- Les quatre propriétés portant sur la loi externe se déduisent des propriétés correspondantes sur chacun des $\mathbb{K}$ -espaces vectoriels $E_1, \ldots, E_n$. Par exemple, si $(x_1, \ldots, x_n) \in E_1 \times \cdots \times E_n$ et $(\lambda, \mu) \in \mathbb{K}^2$, alors on a :

$$
\begin{array}{l l} \lambda \cdot (\mu \cdot (x_{1}, \ldots , x_{n})) = \lambda \cdot (\mu x_{1}, \ldots , \mu x_{n}) & \text {multiplication par} \mu \\ = (\lambda (\mu x_{1}), \ldots , \lambda (\mu x_{n})) & \text {multiplication par} \lambda \\ = ((\lambda \mu) x_{1}, \ldots , (\lambda \mu) x_{n}) & \text {propriété de chacune des lois externes} \\ = (\lambda \mu) \cdot (x_{1}, \ldots , x_{n}) & \text {mise en facteur de} \lambda \mu . \end{array}
$$

Proposition 4 Considérons l'ensemble $E^{\Omega}$ muni de la loi interne + et la loi externe .

- Comme $(E, +)$ est un groupe commutatif, l'ensemble $E^{\Omega}$ est un groupe commutatif pour la loi + (cf. page 681); de plus :

\* l'élément neutre de ce groupe est alors la fonction nulle 0 : t ↦ 0 ;

\* une fonction f a pour opposée la fonction -f : Ω → E

$$
t \quad \longmapsto \quad - f (t).
$$

- Montrons les quatre propriétés portant sur la loi externe.

Soit $f$ et $g$ deux éléments de $E^{\Omega}$ et $\lambda$ et $\mu$ deux scalaires.

\* On a $1 \cdot f = f$ car, pour tout $t \in \Omega$ :

$$
\left(1 \cdot f\right) (t) = 1 \cdot f (t) = f (t).
$$

\* On a $\lambda \cdot (\mu \cdot f) = (\lambda \mu) \cdot f$ car, pour tout $t \in \Omega$ :

$$
\lambda \cdot (\mu \cdot f) (t) = \lambda \cdot (\mu \cdot f (t)) = (\lambda \mu) \cdot f (t) = ((\lambda \mu) \cdot f) (t).
$$

\* De plus, on a $(\lambda + \mu) \cdot f = \lambda \cdot f + \mu \cdot f$ car, pour tout $t \in \Omega$ :

$$
\big ((\lambda + \mu) \cdot f \big) (t) = (\lambda + \mu) \cdot f (t) = \lambda \cdot f (t) + \mu \cdot f (t) = (\lambda \cdot f + \mu \cdot f) (t).
$$

\* Enfin, on a $\lambda \cdot (f + g) = \lambda \cdot f + \lambda \cdot g$ car, pour tout $t \in \Omega$ :

$$
\bigl (\lambda \cdot (f + g) \bigr) (t) = \lambda \cdot ((f + g) (t)) = \lambda \cdot (f (t) + g (t)) = \lambda \cdot f (t) + \lambda \cdot g (t) = (\lambda \cdot f + \lambda \cdot g) (t).
$$

Proposition 7 Posons $F = \bigcap_{i\in I}F_i$.

- Chaque sous-espace vectoriel $F_{i}$ contient 0, donc leur intersection $F$ aussi.

- Soit $(x,y)\in F^{2}$ et $\lambda\in\mathbb{K}$. Pour tout $i\in I$, on a $x\in F_{i}$ et $y\in F_{i}$ donc, comme $F_{i}$ est un sous-espace vectoriel, $\lambda x+y\in F_{i}$. Par suite, $\lambda x+y$ appartient à $F$.

Ainsi, F est un sous-espace vectoriel.
