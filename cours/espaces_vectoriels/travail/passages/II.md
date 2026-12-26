# Dossier de la partie II

## Plan

I. Structure d'espace vectoriel
II. Sous-espaces vectoriels
  A. Définition et caractérisation
    1. Définition
    2. Caractérisation par les combinaisons linéaires
    3. Un sous-espace vectoriel est un espace vectoriel
    4. Méthodes
  B. Exemples
    1. Dans K^n
    2. Espaces de fonctions et de suites
    3. Polynômes et matrices
  C. Intersection et réunion
    1. Intersection
    2. Réunion et complémentaire
  D. Sous-espace vectoriel engendré
    1. Sous-espace engendré par une famille finie
    2. Droites et plans vectoriels
    3. Exemples et méthode
    4. Sous-espace engendré par une partie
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
| II, V | partie de E | $A$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| C1 | II | R81, R84 | contradiction : L9 p.8 dit qu'il n'y a aucun théorème sur la réunion de deux sous-espaces. Faux : L11 p.8 prouve que la réunion est un sous-espace si et seulement si l'un des deux est inclus dans l'autre. Garder L11 et la mise en garde |
| D1 | toutes | - | K désigne R ou C partout (L10 prend un corps quelconque) |
| D2 | toutes | - | applications linéaires, dimension, rang, hyperplans : autres chapitres, ne pas les utiliser dans une preuve. « Espace de dimension n » (L10 p.1) : dire seulement R^n |
| D6 | II | R49, R53, R56 | définition : contient 0_E, stable par addition, stable par produit par un scalaire (L7, L10, L11) ; la version de L8 et L9 par les combinaisons linéaires est la caractérisation R53 ; la définition de L9 par « mêmes lois » est la remarque R56 |
| D7 | II | R54 | L9 l350 : lire (λ ; μ) dans K^2 et non dans F^2 |
| D8 | II | R93, R94 | L9 l447-452 : il manque u non nul pour la droite, u et v non colinéaires pour le plan ; prendre les définitions L9 l459-466 |
| D9 | II | R86 | le cadre « Vect » de L10 p.32 est une image sans dessin ; son texte : u appartient à Vect(v_1,…,v_n) si et seulement s'il existe λ_1,…,λ_n dans K tels que u = λ_1 v_1 + … + λ_n v_n ; dans L9 l444-445, la lettre Z désigne la famille cursive |
| D18 | I, II | R21, R66 | préciser toujours le corps (R ou C) pour l'espace C |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ev-dim-finie-appli-3-p23-1.jpg | droite F d'équation x+y=0 dans R^2 | R62 |
| ev-dim-finie-appli-3-p23-2.jpg | F1 droite ne passant pas par 0, F2 réunion des deux axes, F3 quart de plan | R67 |
| ev-dim-finie-appli-3-p27-2.jpg | deux plans F et G de R^3 qui se coupent selon une droite | R80 |
| ev-dim-finie-appli-3-p28-1.jpg | axes F (vertical) et G (horizontal), (0,1)+(1,0) = (1,1) hors de la réunion | R83 |
| ev-dim-finie-appli-3-p33-1.jpg | droite Vect(u) dirigée par u et passant par 0 ; écrire Ku = Vect(u) et non K = Vect(u) | R93 |
| ev-dim-finie-appli-3-p33-2.jpg | plan Vect(u, v) contenant 0 et les vecteurs u et v non colinéaires | R94 |
| ev-p8-1.jpg | deux droites F et G, x dans F, y dans G et x+y hors de la réunion | R84 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L7:l19-1211 | K est R ou C |
| L7:l104-1211 | E est un K-espace vectoriel |
| L8:l1-311 | K est R ou C |
| L9:l78-688 | K est R ou C |
| L10:l186-1200 | K est un corps quelconque dans la source ; ici K est R ou C |
| L11:l24-1513 | K est R ou C |
| L11:l77-1513 | E est un K-espace vectoriel |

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

## Erreurs des sources déjà repérées

ERREUR | R65 | - | L8 p.7 | vecteur nul de R^5 écrit avec six zéros | (0,0,0,0,0) | cinq composantes
ERREUR | R58 | - | L9 p.7 | F n'est pas un espace vectoriel de E | F n'est pas un sous-espace vectoriel de E | conclusion de la même méthode
ERREUR | R93 | - | L10 p.33 | figure : K = Vect(u) | Ku = Vect(u) | texte de l'exemple 20

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R49 | Sous-espace vectoriel | définition | L7:l244-256,L8:l36-40,L10:l612-622,L10:l624-632,L11:l258-268 | II.A.1 | mixte |
| R50 | Remplacer « contient 0 » par « non vide » | remarque | L7:l275,L9:l398-402,L11:l282 | II.A.1 | mixte |
| R51 | Sous-espaces vectoriels triviaux {0} et E | remarque | L7:l273,L11:l280 | II.A.1 | mixte |
| R52 | Ne pas oublier de vérifier que F est inclus dans E | mise en garde | L7:l277,L9:l395-397,L11:l284 | II.A.1 | mixte |
| R53 | Caractérisation par la stabilité par combinaison linéaire | théorème + preuve | L7:l258-266,L8:l36-40,L8:l189,L9:l99,L9:l380-393,L10:l856-866,L10:l868-879,L11:l270-276 | II.A.2 | mixte |
| R54 | Stabilité par combinaison linéaire d'un nombre quelconque de vecteurs | remarque | L7:l268,L9:l346-352,L11:l278 | II.A.2 | mixte |
| R55 | Un sous-espace vectoriel est un espace vectoriel | proposition + preuve | L7:l305-313,L7:l315-323,L8:l42,L10:l665-671,L10:l700-704,L11:l313-321,L11:l323-327 | II.A.3 | mixte |
| R56 | Sous-espace défini comme partie qui est un espace vectoriel | remarque | L9:l364-366 | II.A.3 | garder L9 |
| R57 | Montrer que F est un sous-espace vectoriel de E | méthode | L8:l179-187,L9:l141,L9:l354-356 | II.A.4 | mixte |
| R58 | Montrer que F n'est pas un sous-espace vectoriel de E | méthode | L9:l143-145,L9:l404-412 | II.A.4 | garder L9 |
| R59 | Montrer qu'un ensemble est un espace vectoriel | méthode | L7:l348,L8:l206-217,L9:l368-378,L10:l608-610,L10:l673,L11:l343 | II.A.4 | mixte |
| R60 | Autres façons de montrer un sous-espace vectoriel | méthode | L8:l193-202,L9:l149-151,L9:l424-425 | II.A.4 | mixte |
| R61 | Ensemble d'équation ax+by=0 dans K^2 | exemple | L7:l279-291,L11:l288-298 | II.B.1 | mixte |
| R62 | Droite x+y=0 dans R^2 | exemple | L10:l634-644,L10:l647 | II.B.1 | garder L10 |
| R63 | Solutions d'un système linéaire homogène | théorème + preuve | L8:l48,L10:l706-716,L10:l718-725 | II.B.1 | mixte |
| R64 | Système dont les solutions forment un plan | exemple | L10:l729-743 | II.B.1 | garder L10 |
| R65 | Système à cinq inconnues, rédaction complète | exemple | L8:l221-251 | II.B.1 | garder L8 |
| R66 | R et iR dans le R-espace vectoriel C | exemple | L7:l299,L11:l306 | II.B.1 | mixte |
| R67 | Trois parties de R^2 qui ne sont pas des sous-espaces | exemple | L10:l653-661,L10:l663 | II.B.1 | garder L10 |
| R68 | R n'est pas un sous-espace du C-espace vectoriel C | exemple | L7:l301,L11:l308 | II.B.1 | mixte |
| R69 | Fonctions paires, fonctions impaires | exemple | L7:l293,L8:l286-309,L10:l676-694,L11:l300 | II.B.2 | mixte |
| R70 | Fonctions nulles en un point | exemple | L7:l295,L11:l302 | II.B.2 | mixte |
| R71 | Fonctions continues, fonctions dérivables | exemple | L8:l52,L10:l529,L10:l649 | II.B.2 | mixte |
| R72 | Fonctions de classe C^n sur un intervalle | exemple | L7:l338-340,L8:l171-177,L11:l329-333 | II.B.2 | mixte |
| R73 | Fonctions en escalier, fonctions continues par morceaux | exemple | L7:l342,L11:l335 | II.B.2 | mixte |
| R74 | Solutions de y'+a(x)y=0 | exemple | L7:l297,L8:l52,L11:l304 | II.B.2 | à compléter : vérification directe avec λy+z |
| R75 | Suites réelles convergentes | exemple | L10:l651 | II.B.2 | à compléter : justifier par les opérations sur les limites |
| R76 | K_n[X] sous-espace vectoriel de K[X] | proposition | L7:l344,L8:l50,L9:l101,L9:l414-416,L11:l337 | II.B.3 | à compléter : preuve par le degré d'une combinaison linéaire |
| R77 | Matrices symétriques, antisymétriques, triangulaires | exemple | L7:l346,L8:l44-46,L10:l696-698,L11:l339 | II.B.3 | mixte |
| R78 | Intersection de deux sous-espaces vectoriels | proposition + preuve | L7:l330,l354-356,L7:l358-364,L9:l107,L9:l419-422,L10:l881-887,L10:l889-897,L11:l345-349,L11:l351-357 | II.C.1 | mixte |
| R79 | Intersection d'une famille de sous-espaces vectoriels | proposition + preuve | L7:l334-336,l366-368,L7:l370,L7:l1074-1080,L8:l55,L9:l419-422,L10:l881-887,L11:l362-364,L11:l366,L11:l1306-1312 | II.C.1 | mixte |
| R80 | Droite de R^3 intersection de deux plans | exemple | L10:l901-917,L10:l915 | II.C.1 | garder L10 |
| R81 | La réunion n'est pas un sous-espace vectoriel en général | mise en garde | L7:l373,L9:l427-428,L11:l368 | II.C.2 | contradiction C1 |
| R82 | Réunion de R et iR dans C | exemple | L7:l375 | II.C.2 | garder L7 |
| R83 | Réunion des deux axes de R^2 | exemple | L10:l920-922,L10:l924 | II.C.2 | garder L10 |
| R84 | Condition pour que la réunion soit un sous-espace vectoriel | proposition + preuve | L7:l381,L11:l370,L11:l372-376,L11:l378 | II.C.2 | garder L11 |
| R85 | Le complémentaire n'est jamais un sous-espace vectoriel | mise en garde | L7:l385,L11:l380 | II.C.2 | mixte |
| R86 | Sous-espace vectoriel engendré par une famille finie | proposition + preuve | L7:l571-575,L7:l577-579,L7:l1142-1156,L9:l109,L9:l430-435,L9:l437-445,L10:l1120-1132,L10:l1184-1194 | II.D.1 | mixte |
| R87 | Écriture de Vect et caractérisation de ses éléments | propriété | L7:l581-587,L9:l437-445,L11:l629-633 | II.D.1 | mixte |
| R88 | Chaque vecteur de la famille appartient à son Vect | remarque | L7:l589 | II.D.1 | garder L7 |
| R89 | Sous-espace engendré par la famille vide | remarque | L7:l591,L11:l574 | II.D.1 | mixte |
| R90 | Vect d'une famille indexée par un ensemble fini | remarque | L7:l593 | II.D.1 | garder L7 |
| R91 | Vect est le plus petit sous-espace contenant la famille | proposition + preuve | L7:l632-636,L10:l1120-1132,L10:l1135-1137,L10:l1196 | II.D.1 | mixte |
| R92 | Vect d'un seul vecteur | exemple | L7:l611,L11:l600 | II.D.2 | mixte |
| R93 | Droite vectorielle | définition | L7:l613-617,L9:l447-452,L9:l459-461,L10:l1141-1143,L10:l1145,L11:l602-606 | II.D.2 | mixte |
| R94 | Plan vectoriel | définition | L9:l447-452,L9:l463-466,L10:l1147,L10:l1149 | II.D.2 | mixte |
| R95 | Montrer un sous-espace en l'écrivant comme un Vect | méthode | L7:l620,L9:l454-457,L10:l1169,L11:l645 | II.D.3 | mixte |
| R96 | Partie de R^3 paramétrée par deux réels | exemple | L7:l622-628,L11:l647-653 | II.D.3 | mixte |
| R97 | Plan x-y-z=0 écrit comme un Vect | exemple | L10:l1171-1181 | II.D.3 | garder L10 |
| R98 | Équation du plan engendré par deux vecteurs | exemple | L10:l1151-1157 | II.D.3 | à compléter : calcul de l'équation x-2y+z=0 par élimination |
| R99 | Sous-espaces engendrés par (1), (i) et (1,i) dans C | exemple | L7:l595-603,L11:l590-598 | II.D.3 | mixte |
| R100 | K_n[X] engendré par (1,X,…,X^n) | exemple | L7:l605-609,L11:l635-641 | II.D.3 | mixte |
| R101 | Fonctions polynomiales de degré au plus 2 | exemple | L10:l1159-1167 | II.D.3 | garder L10 |
| R102 | Combinaison linéaire de vecteurs d'une partie | définition | L8:l67,L8:l69 | II.D.4 | garder L8 |
| R103 | Existence du plus petit sous-espace contenant une partie | proposition + preuve | L8:l71,L10:l1139,L11:l560-568,L11:l570-572,L11:l1383-1391 | II.D.4 | mixte |
| R104 | Vect A est l'ensemble des combinaisons linéaires de vecteurs de A | proposition + preuve | L8:l71,L11:l576-582,L11:l584-588,L11:l1394-1410 | II.D.4 | mixte |

# Extraits des sources

## L7 p. 5, lignes 236-393
### II Sous-espaces vectoriels

### 1 Définition et exemples

Exo 21.2

Définition 3

On dit qu'une partie $F$ de $E$ est un sous-espace vectoriel de $E$ si :

Exo 21.3

- $0_{E} \in F$ ;

Exo 21.4

- $F$ est stable par addition: $\forall (x,y)\in F^2$ $x + y\in F$

- $F$ est stable par multiplication par un scalaire: $\forall \lambda \in \mathbb{K} \quad \forall x \in F \quad \lambda x \in F$.

### Remarques

- Les deux conditions de stabilité peuvent se réécrire en une seule, qui leur est équivalente :

$$
\forall \lambda \in \mathbb {K} \quad \forall (x, y) \in F^{2} \quad \lambda x + y \in F,
$$

ou encore : $\forall (\lambda ,\mu)\in \mathbb{K}^{2}\quad \forall (x,y)\in F^{2}\quad \lambda x + \mu y\in F.$

- Une récurrence immédiate montre qu'un sous-espace vectoriel est stable par combinaison linéaire.

<!-- p. 6 -->
### Chapitre 21. Espaces vectoriels

- Les parties $E$ et $\{0_E\}$ sont des sous-espaces vectoriels de $E$ appelés sous-espaces vectoriels triviaux de $E$.

- On obtient une définition équivalente en remplaçant l'axiome « $0_{E} \in F$ » par l'axiome « $F \neq \varnothing$ », mais le moyen le plus simple de montrer que F est non vide reste de vérifier qu'il contient le vecteur nul.

Attention Pour montrer que $F$ est un sous-espace vectoriel de $E$, il ne faut pas oublier de vérifier $F \subset E$.

Ex. 6. Étant donné $(a,b) \in \mathbb{K}^2$, l'ensemble $F_{a,b} = \{(x,y) \in \mathbb{K}^2 : ax + by = 0\}$ est un sous-espace vectoriel de $\mathbb{K}^2$. En effet, $F_{a,b}$ est une partie de $\mathbb{K}^2$ et :

- le vecteur nul $(0,0)$ appartient à $F_{a,b}$ ;

- étant donné $\left((x_{1},y_{1}),(x_{2},y_{2})\right)\in F_{a,b}^{2}$ et $\lambda$ un scalaire, le vecteur $\lambda (x_1,y_1) + (x_2,y_2)$ s'écrit $(\lambda x_{1} + x_{2},\lambda y_{1} + y_{2})$ et l'on a :

$$
a (\lambda x_{1} + x_{2}) + b (\lambda y_{1} + y_{2}) = \lambda \underbrace {(a x_{1} + b y_{1})}_{= 0} + \underbrace {(a x_{2} + b y_{2})}_{= 0} = 0
$$

donc $\lambda(x_{1},y_{1})+(x_{2},y_{2})$ appartient à $F_{a,b}$.

Ex. 7. L'ensemble des fonctions paires est un sous-espace vectoriel de $\mathbb{R}^{\mathbb{R}}$.

Ex. 8. L'ensemble des fonctions nulles en 1 est un sous-espace vectoriel de $\mathbb{K}^{\mathbb{R}}$.

Ex. 9. Soit $a \in \mathcal{C}(\mathbb{R}, \mathbb{K})$. On a montré au chapitre 8 que l'ensemble des fonctions solutions de l'équation différentielle homogène $y' + a(x)y = 0$ est un sous-espace vectoriel de $\mathbb{K}^{\mathbb{R}}$.

Ex. 10. L'ensemble IR des nombres réels et l'ensemble iIR des imaginaires purs sont deux sous-espaces vectoriels du IR-espace vectoriel C.

Ex. 11. En revanche, IR n'est pas un sous-espace vectoriel du C-espace vectoriel C puisque l'on a $1 \in IR$ mais $i = i1 \notin IR$.

### Proposition 7

Soit F un sous-espace vectoriel de E. Par définition, les lois de E induisent sur F une loi de composition interne et une loi externe :

$$
\begin{array}{ccc} F^{2} & \longrightarrow & F \\ (x, y) & \longmapsto & x + y \end{array} \qquad \text {et} \qquad \begin{array}{ccc} \mathbb {K} \times F & \longrightarrow & F \\ (\lambda , x) & \longmapsto & \lambda x. \end{array}
$$

Muni de ces lois induites, le sous-espace vectoriel $F$ est un $\mathbb{K}$ -espace vectoriel.

### Démonstration.

- L'addition étant commutative et associative sur $E$, c'est le cas de l'addition induite sur $F$.

- Par définition, le vecteur nul de $E$ appartient à $F$ donc $F$ possède un élément neutre pour +.

- Pour tout $x \in F$, on a $-x = (-1) \cdot x$ donc par stabilité de $F$ par la loi externe, on a $-x \in F$, ce qui montre que tout élément de $F$ possède un opposé dans $F$.

- Enfin, les quatre propriétés concernant la loi externe, qui sont vraies pour les éléments de $E$ le sont a fortiori pour les éléments de $F$.

<!-- p. 7 -->

Proposition 8

Proposition 9

Si $(F_{i})_{i\in I}$ est une famille de sous-espaces vectoriels de $E$, alors $\bigcap_{i\in I}F_{i}$ est un sous-espace vectoriel de $E$.

Les exemples de sous-espaces vectoriels suivants fournissent de nouveaux $\mathbb{K}$ -espaces vectoriels de référence.

Ex. 12. Si $I$ est un intervalle de $\mathbb{R}$ d'intérieur non vide et si $n \in \mathbb{N} \cup \{\infty\}$, alors les théorèmes d'analyse montrent que $\mathcal{C}^n(I, \mathbb{K})$ est un sous-espace vectoriel de $\mathbb{K}^I$.

Ex. 13. Étant donné deux réels $a$ et $b$ tels que $a < b$, l'ensemble $\mathcal{E}([a,b],\mathbb{IK})$ des fonctions en escalier sur $[a,b]$ est un sous-espace vectoriel de $\mathbb{IK}^{[a,b]}$.

Ex. 14. L'ensemble $\mathbb{IK}_n[X]$ est un sous-espace vectoriel de $\mathbb{IK}[X]$.

Ex. 15. Les ensembles $\mathcal{S}_{n}(\mathbb{IK})$ (respectivement $\mathcal{A}_{n}(\mathbb{IK})$, $\mathcal{T}_{n}^{+}(\mathbb{IK})$ et $\mathcal{T}_{n}^{-}(\mathbb{IK})$ ) des matrices carrées symétriques (respectivement antisymétriques, triangulaires supérieures, triangulaires inférieures) de taille $n$ sont des sous-espaces vectoriels de $\mathcal{M}_{n}(\mathbb{IK})$.

Point méthode Dans la très grande majorité des cas, pour montrer qu'un ensemble est muni d'une structure d'espace vectoriel, on montre que c'est un sous-espace vectoriel de l'un des espaces vectoriels fondamentaux décrits dans la section I.2 de la page 750.

Exo 21.5

### 2 Opérations sur les sous-espaces vectoriels

### Intersection de sous-espaces vectoriels

Si $F_{1}$ et $F_{2}$ sont deux sous-espaces vectoriels de $E$, alors $F_{1} \cap F_{2}$ est un sous-espace vectoriel de $E$.

Démonstration.

- Comme $0 \in F_1$ et $0 \in F_2$, on a $0 \in F_1 \cap F_2$.

- Soit $x$ et $y$ appartenant à $F_1 \cap F_2$ et $\lambda$ un scalaire. Les vecteurs $x$ et $y$ appartiennent à $F_1$ et $F_1$ est un sous-espace vectoriel de $E$, donc $\lambda x + y$ appartient à $F_1$. De même, $\lambda x + y$ appartient à $F_2$. Ainsi $\lambda x + y$ appartient à $F_1 \cap F_2$.

Par suite, l'intersection $F_{1} \cap F_{2}$ est un sous-espace vectoriel de $E$.

Plus généralement, l'intersection d'une famille quelconque (finie ou non) de sous-espaces vectoriels de E est un sous-espace vectoriel de E.

.Démonstration page 767

Remarque Si $I$ est l'ensemble vide, alors on a $\bigcap_{i\in I}F_i = \bigcap_{i\in \varnothing}F_i = E$.

<!-- p. 8 -->
Attention La réunion de deux sous-espaces vectoriels n'est pas un sous-espace vectoriel en général!

Ex. 16. Dans le IR-espace vectoriel C, les ensembles IR et iIR sont des sous-espaces vectoriels, mais leur réunion ne l'est pas. En effet, $1 \in IR$ et $i \in iIR$ mais $1 + i \notin IR \cup iIR$, donc $IR \cup iIR$ n'est pas stable par somme.

Remarque Plus généralement, il sera prouvé dans l'exercice 21.6 de la page 770 que si F et G sont deux sous-espaces vectoriels de E, alors $F \cup G$ est un sous-espace vectoriel de E si, et seulement si, $F \subset G$ ou $G \subset F$.

Attention Le complémentaire d'un sous-espace vectoriel n'est jamais un sous-espace vectoriel car il ne contient pas le vecteur nul.

### Somme de deux sous-espaces vectoriels

Définition 4

Étant donné $F_1$ et $F_2$ deux sous-espaces vectoriels de $E$, on appelle somme de $F_1$ et $F_2$, et l'on note $F_1 + F_2$, l'ensemble des vecteurs de $E$ qui s'écrivent comme la somme d'un élément de $F_1$ et d'un élément de $F_2$ :

$$

## L7 p. 11, lignes 563-644
La phase d'analyse fournit l'unicité d'une telle écriture (ce qui prouve que la somme est directe) et celle de synthèse son existence (ce qui montre $F_{1} + F_{2} = E$ ).

### Remarque

Nous verrons dans le chapitre 23 une autre méthode utilisant la notion de dimension.

<!-- p. 12 -->
### 3 Sous-espaces engendrés par une famille finie

Proposition 13

Soit $n \in \mathbb{N}$ et $(x_1, \ldots, x_n) \in E^n$. L'ensemble des vecteurs de $E$ qui sont combinaisons linéaires de la famille $(x_1, \ldots, x_n)$ est un sous-espace vectoriel de $E$, appelé sous-espace vectoriel engendré par la famille $(x_1, \ldots, x_n)$. On le note $\text{Vect}(x_1, \ldots, x_n)$.

Démonstration page 768

Principe de démonstration. On vérifie que le vecteur nul est combinaison linéaire de $(x_{1},\ldots,x_{n})$ et que l'ensemble des combinaisons linéaires de $(x_{1},\ldots,x_{n})$ est stable par addition et multiplication par un scalaire.

### Remarques

- Si $n \geqslant 1$, on a:

$$
\operatorname{Vect} \left(x_{1}, \dots , x_{n}\right) = \left\{\sum_{i = 1}^{n} \lambda_{i} x_{i} \mid \left(\lambda_{1}, \dots , \lambda_{n}\right) \in \mathbb {K}^{n} \right\}.
$$

- Il est immédiat que, pour tout $i \in [1, n]$, on a $x_i \in \text{Vect}(x_1, \ldots, x_n)$.

- Le sous-espace vectoriel engendré par la famille vide est le sous-espace vectoriel trivial $\{0\}$. En effet, toute combinaison linéaire de la famille vide est égale au vecteur nul.

- De façon plus générale, étant donné un ensemble fini $I$ et $(x_{i})_{i\in I}$ une famille finie de vecteurs de $E$, on définit le sous-espace vectoriel engendré par la famille $(x_{i})_{i\in I}$ et l'on note $\mathrm{Vect}(x_i)_{i\in I}$ l'ensemble des combinaisons linéaires de la famille $(x_{i})_{i\in I}$.

Ex. 26. Dans le IR-espace vectoriel C :

- le sous-espace vectoriel engendré par (1) est IR,

- le sous-espace vectoriel engendré par (i) est l'ensemble $i \mathbb{R}$ des imaginaires purs,

- le sous-espace vectoriel engendré par $(1, i)$ est égal à $\mathbb{C}$.

Ex. 27. Le sous-espace vectoriel de $\mathbb{K}[X]$ engendré par $(1, X, \ldots, X^n)$ est $\mathbb{K}_n[X]$, puisque :

$$
\mathbb {K}_{n} [ X ] = \left\{\lambda_{0} + \lambda_{1} X + \dots + \lambda_{n} X^{n} \mid (\lambda_{0}, \lambda_{1}, \dots , \lambda_{n}) \in \mathbb {K}^{n + 1} \right\}.
$$

Ex. 28. Si $a$ est un vecteur d'un espace vectoriel $E$, alors le sous-espace vectoriel engendré par la famille $(a)$ est $\operatorname{Vect}(a) = \{\lambda a \mid \lambda \in \mathbb{K}\}$. Dans le cas où $a = 0$, on a $\operatorname{Vect}(a) = \operatorname{Vect}(0) = \{0\}$.

### Définition 7 (Droite vectorielle)

Si $a$ est un vecteur non nul de $E$, alors le sous-espace vectoriel $\operatorname{Vect}(a)$ est appelé droite vectorielle engendrée par $a$.

Notation On note aussi $\mathbb{I}Ka$ la droite vectorielle engendrée par $a$.

<!-- p. 13 -->
Point méthode Pour montrer qu'une partie de E en est un sous-espace vectoriel, il peut être efficace de mettre en évidence que c'est le sous-espace vectoriel engendré par une certaine famille.

Ex. 29. Dans $\mathbb{R}^3$, considérons $F = \left\{(x - 2y, 2x + y, 3x - 2y) \mid (x, y) \in \mathbb{R}^2\right\}$. Comme on peut écrire :

$$
F = \left\{x (1, 2, 3) + y (-2, 1,-2) \mid (x, y) \in \mathbb {R}^{2} \right\},
$$

il est immédiat que $F = \operatorname{Vect}(u, v)$ où $u = (1, 2, 3)$ et $v = (-2, 1, -2)$. En particulier, $F$ est un sous-espace vectoriel de $\mathbb{R}^3$.

Soit $n \in \mathbb{N}$ et $(x_1, \ldots, x_n)$ une famille de vecteurs de $E$. Tout sous-espace vectoriel contenant les vecteurs $x_1, \ldots, x_n$ contient $\text{Vect}(x_1, \ldots, x_n)$.

Démonstration. Un sous-espace vectoriel étant stable par combinaison linéaire, tout sous-espace vectoriel $F$ contenant $x_{1},\ldots,x_{n}$ contient toute combinaison linéaire de $(x_{1},\ldots,x_{n})$ et ainsi $\operatorname{Vect}(x_{1},\ldots,x_{n})\subset F$.

Reformulation De manière informelle, on dit que $\operatorname{Vect}(x_{1},\ldots,x_{n})$ est, au sens de l'inclusion, le plus petit sous-espace vectoriel contenant $x_{1},\ldots,x_{n}$.

### III Familles finies de vecteurs

Conformément au programme, toutes les familles considérées sont finies.

### 1 Familles génératrices

### Définition 8

## L7 p. 21, lignes 1066-1088
$$

\* Enfin, on a $\lambda \cdot (f + g) = \lambda \cdot f + \lambda \cdot g$ car, pour tout $t \in \Omega$ :

$$
\left(\lambda \cdot (f + g)\right) (t) = \lambda \cdot ((f + g) (t)) = \lambda \cdot (f (t) + g (t)) = \lambda \cdot f (t) + \lambda \cdot g (t) = (\lambda \cdot f + \lambda \cdot g) (t).
$$

Proposition 9 Posons $F = \bigcap_{i\in I}F_i$.

- Chaque sous-espace vectoriel $F_{i}$ contient 0, donc leur intersection $F$ aussi.

- Soit $(x,y)\in F^{2}$ et $\lambda\in\mathbb{K}$. Pour tout $i\in I$, on a $x\in F_{i}$ et $y\in F_{i}$ donc, comme $F_{i}$ est un sous-espace vectoriel, $\lambda x+y\in F_{i}$. Par suite, $\lambda x+y$ appartient à $F$.

Ainsi, F est un sous-espace vectoriel.

### Proposition 10

- Par définition, on a $F_{1} + F_{2} \subset E$. De plus :

\* le vecteur nul de E appartient à $F_{1}$ et à $F_{2}$ et l'on a $0 = 0 + 0$ donc $0 \in F_{1} + F_{2}$ ;
\* soit $(x, y) \in (F_{1} + F_{2})^{2}$ et $\lambda$ un scalaire. Par définition, il existe $(x_{1}, x_{2}) \in F_{1} \times F_{2}$ et $(y_{1}, y_{2}) \in F_{1} \times F_{2}$ tels que $x = x_{1} + x_{2}$ et $y = y_{1} + y_{2}$. On peut donc écrire :

## L7 p. 22, lignes 1134-1164
Comme $F_{1}$ et $F_{2}$ sont des sous-espaces vectoriels de $E$, on a :

$$
x_{1} - y_{1} \in F_{1} \quad \text { et } \quad y_{2} - x_{2} \in F_{2}.
$$

Par suite, $x_{1}-y_{1}=y_{2}-x_{2}\in F_{1}\cap F_{2}$ donc $x_{1}-y_{1}=y_{2}-x_{2}=0$ ; on en déduit $x_{1}=y_{1}$ et $y_{2}=x_{2}$, ce qui prouve l'unicité de la décomposition.

### Proposition 13

- Par définition, on a $\operatorname{Vect}(x_1, \ldots, x_n) \subset E$.

- Le vecteur nul est combinaison linéaire de $x_{1},\ldots,x_{n}$ (il suffit de prendre tous les scalaires nuls).

- Étant donné $(x,y)\in\left(\operatorname{Vect}(x_{1},\ldots,x_{n})\right)^{2}$ et $\lambda\in\mathbb{K}$, on peut trouver $(\lambda_{1},\ldots,\lambda_{n})\in\mathbb{K}^{n}$

et $(\mu_{1},\ldots,\mu_{n})\in\mathbb{K}^{n}$ tels que $x=\sum_{k=1}^{n}\lambda_{k}x_{k}$ et $y=\sum_{k=1}^{n}\mu_{k}x_{k}$ et ainsi :

$$
\lambda x + y = \lambda \sum_{k = 1}^{n} \lambda_{k} x_{k} + \sum_{k = 1}^{n} \mu_{k} x_{k} = \sum_{k = 1}^{n} (\lambda \lambda_{k} + \mu_{k}) x_{k}
$$

donc $\lambda x + y$ appartient à $\operatorname{Vect}(x_1, \ldots, x_n)$.

### Proposition 16

- Supposons la famille $\mathcal{F}$ génératrice de $E$. Tout vecteur de $E$ est alors combinaison linéaire de $\mathcal{F}$, et a fortiori tout vecteur de $\mathcal{G}$.

- Réciproquement, supposons que tout vecteur de $\mathcal{G}$ est combinaison linéaire de $\mathcal{F}$. Ainsi tout vecteur de $\mathcal{G}$ appartient au sous-espace vectoriel $\operatorname{Vect}(\mathcal{F})$ donc $\operatorname{Vect}(\mathcal{G}) \subset \operatorname{Vect}(\mathcal{F})$ d'après la proposition 14 de la page 759. Comme on a $\operatorname{Vect}(\mathcal{G}) = E$, on en déduit $E \subset \operatorname{Vect}(\mathcal{F})$ et ainsi $E = \operatorname{Vect}(\mathcal{F})$.

Proposition 17 Supposons d'abord les vecteurs x et y colinéaires.

## L8 p. 1, lignes 28-79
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

Proposition-Définition 17.6.— Soit F et G deux sous-espaces vectoriels d'un même K-espace vectoriel E, on note  $F + G$  l'ensemble de tous les vecteurs de E somme d'un vecteur de F et d'un vecteur de G:

[  F + G = \{x + y; x \in F, y \in G\} = \{v \in E \mid \exists(x, y) \in F \times G, v = x + y\}.  ]

F + G est un sous-espace vectoriel de E, appelé somme de F et G.

## L8 p. 6, lignes 163-259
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

2 On montre que $F$ est stable par combinaisons linéaires : on considère $(x,y)\in F^{2}$ et $(\lambda,\mu)\in\mathbb{K}^{2}$, arbitraires, on vérifie que $\lambda\cdot x+\mu\cdot y$ appartient à $F$.

Remarque : pour vérifier la stabilité par combinaison linéaire, on peut vérifier aussi que pour tout couple $(x, x') \in F^{2}$ et pour tout scalaire $\lambda \in K$, on a $\lambda x + x'$ appartient à F.

Mise en œuvre : exercice 17.1

Outre la définition, signalons qu'il existe d'autres méthodes pour montrer que $F$ est un sous-espace vectoriel de $E$ :

▶ vérifier que F est le sous-espace vectoriel engendré par une partie A de E, c'est-à-dire l'ensemble de toutes les combinaisons linéaires d'une famille de vecteurs de $E$. Cette méthode est très efficace lorsqu'on connaît un paramétrage de $F$ ;

<!-- p. 7 -->
▶ vérifier que F est l'intersection d'autres sous-espaces vectoriels;

▶ vérifier que F est la somme de sous-espaces vectoriels;

▶ vérifier que F est l'image ou le noyau d'une application linéaire.

Mise en œuvre : exercice 17.2

Méthode 17.4.— Comment montrer qu'un ensemble est un espace vectoriel
Pour démontrer qu'un ensemble F, muni de deux lois est un K-espace vectoriel, on a rarement recours à la définition axiomatique en 8 points! Il est beaucoup plus facile de montrer que F est un sous-espace vectoriel.

① Trouver un espace vectoriel de référence E contenant F.

② Montrer, à l'aide de la méthode 17.3 que F est un sous-espace vectoriel de E.

En dernier recours, on peut utiliser la définition :

- démontrer les 4 propriétés de l'addition : associativité, commutativité, existence d'un élément neutre et existence d'opposés;

- démontrer les 4 propriétés de la multiplication : associativité mixte, distributivité à droite et à gauche et le fait que 1· agit comme l'identité.

Mise en œuvre : exercice 17.5.

Exemple : soit $(S)$ le système d'équations linéaires $(S)$ $\left\{\begin{aligned}x_{1}+x_{3}&=0\\ x_{2}+x_{4}+2x_{5}&=0\\ -x_{1}+3x_{2}+x_{3}+x_{4}-4x_{5}&=0\end{aligned}\right.$

Montrons que l'ensemble $F = \left\{(x_1, x_2, x_3, x_4, x_5) \in \mathbb{R}^5 \mid (x_1, x_2, x_3, x_4, x_5) \text{ est solution de } (S)\right\}$ est un espace vectoriel.

Voici une démonstration adéquate :

On montre à l'aide de la définition que l'ensemble $F$ est un sous-espace vectoriel de l'espace $\mathbb{R}^{5}$ : 1 Le vecteur nul $0_{\mathbb{R}^{5}} = (0,0,0,0,0,0)$ vérifie le système des trois équations, donc appartient à $F$.

② Soit $x = (x_{1}, x_{2}, x_{3}, x_{4}, x_{5})$ et $x' = (x_{1}', x_{2}', x_{3}', x_{4}', x_{5}')$ deux éléments de F, puis $\lambda$ un scalaire réel. Alors :

$$
\lambda \cdot (x_{1}, x_{2}, x_{3}, x_{4}, x_{5}) + (x_{1}^{\prime}, x_{2}^{\prime}, x_{3}^{\prime}, x_{4}^{\prime}, x_{5}^{\prime}) = (\lambda \cdot x_{1} + x_{1}^{\prime}, \dots , \lambda \cdot x_{5} + x_{5}^{\prime}).
$$

À partir des équations vérifiées par les nombres $x_{i}$ et $x_{i}^{\prime}$, pour $1 \leqslant i \leqslant 5$, on vérifie que :

$$
0 = (\lambda \cdot x_{1} + x_{1}^{\prime}) + (\lambda \cdot x_{3} + x_{3}^{\prime})
$$

$$
0 = \left(\lambda \cdot x_{2} + x_{2}^{\prime}\right) + \left(\lambda \cdot x_{4} + x_{4}^{\prime}\right) + 2 \left(\lambda \cdot x_{5} + x_{5}^{\prime}\right)
$$

$$
{ 0 } { = } { - ( \lambda \cdot x_{1} + x_{1}^{\prime} ) + 3 ( \lambda \cdot x_{2} + x_{2}^{\prime} ) + ( \lambda \cdot x_{3} + x_{3}^{\prime} ) + ( \lambda \cdot x_{4} + x_{4}^{\prime} ) - 4 ( \lambda \cdot x_{5} + x_{5}^{\prime} ) }
$$

Ainsi, le vecteur $\lambda\cdot x+x'$ appartient à $F$.

Ceci étant vrai pour tout couple $(x, x') \in F^2$ et pour tout $\lambda \in \mathbb{R}$, on peut conclure que $F$ est un sous-espace vectoriel de $\mathbb{R}^5$. C'est donc en particulier un $\mathbb{R}$ -espace vectoriel.

<!-- p. 8 -->
### Sous-espaces supplémentaires

Méthode 17.5.— Comment montrer que des sous-espaces sont supplémentaires

Soit F et G, deux sous-espaces d'un espace vectoriel E. Pour montrer que F et G sont

## L8 p. 8, lignes 278-312
- $x = x_F + x_G$

- $x_F \in F$

- $x_G \in G$

### Mise en œuvre : exercice 17.6.

Exemple : en notant respectivement P et I l'ensemble des fonctions paires et impaires définies de R dans R, montrer que les deux ensembles P et I sont deux sous-espaces supplémentaires dans l'espace vectoriel $\mathcal{F}(\mathbb{R},\mathbb{R})$.

Attention à ne rien oublier et également à adapter les notations au problème considéré : il serait malvenu de noter les vecteurs de l'espace $\mathcal{F}(\mathbb{R},\mathbb{R})$ par les lettres $x$ ou $x'$ car il s'agit en fait de fonctions. On prendra plutôt les lettres $f$ ou $g$.

- On montre que les ensembles $\mathfrak{P}$ et $\mathfrak{I}$ sont deux sous-espaces de l'espace vectoriel de référence $\mathcal{F}(\mathbb{R},\mathbb{R})$. Détaillons la rédaction pour $\mathfrak{P}$.

La fonction nulle $f: x \to 0$ est une fonction paire car : $\forall x \in R$, $f(-x) = 0 = f(x)$.

Ensuite, soit $f$ et $g$ dans $\mathfrak{P}$ puis $\lambda$ dans $\mathbb{R}$. Alors :

$$
\forall x \in \mathbb {R}, (\lambda \cdot f + g) (-x) = \lambda \cdot f (-x) + g (-x) = \lambda \cdot f (x) + g (x) = (\lambda \cdot f + g) (x).
$$

La fonction $(\lambda \cdot f + g)$ est encore dans l'ensemble P.

- On montre ensuite que $\mathcal{F}(\mathbb{R},\mathbb{R}) = \mathfrak{P} \oplus \mathfrak{I}$ à l'aide de la définition.

1 Soit f une fonction dans $P \cap J$.

Soit $x \in R$. Comme la fonction f est paire, alors $f(x) = f(-x)$ et comme la fonction f est également impaire, alors $f(x) = -f(-x)$, d'où $f(x) = -f(x)$ et $f(x) = 0$. La fonction f est la fonction nulle.
[2] Soit f une fonction de R dans R.

En posant $g: x \mapsto \frac{f(x) + f(-x)}{2}$ et $h: x \mapsto \frac{f(x) - f(-x)}{2}$, alors les fonctions g et h sont respectivement paires et impaires et $f = g + h$.

En guise d'illustration, on sait que la fonction exponentielle se décompose donc d'une seule façon en une fonction paire plus une fonction impaire. Voici cette décomposition : exp = ch + sh.

## L9 p. 4, lignes 91-117
- Th : Des $\mathbb{C}$ -espaces vectoriels : $\mathbb{C}$, $\mathbb{C}^n$, $\mathbb{C}[X]$, $\mathfrak{F}(\mathbb{R};\mathbb{C})$, $\mathfrak{F}(\mathbb{N};\mathbb{C})$, $\mathcal{M}_{n,p}(\mathbb{C})$.

- Déf : Combinaison linéaire de vecteurs.

- Th : Soit $E$ un $\mathbf{K}$ -espace vectoriel, $u \in E$ et $\lambda \in \mathbf{K}$. $\lambda u = 0 \Leftrightarrow \lambda = 0$ ou $u = 0$.

- Déf : Sous-espace vectoriel.

- Th : Caractérisation d'un sous-espace vectoriel $F$ par $F$ non vide et $F$ stable par combinaison linéaire.

- Th : $\mathbb{R}_n[X]$ est un sous-espace vectoriel de $\mathbb{R}[X]$.

- Déf : Hyperplan de $\mathbf{K}^n$.

- Th : Un hyperplan est un sous-espace vectoriel de $\mathbf{K}^n$.

- [Th] : L'intersection de deux sous-espaces vectoriels est un sous-espace vectoriel.

- Th : L'ensemble des combinaisons linéaires de $n$ vecteurs de $E$ est un sous-espace vectoriel de $E$.

- Déf : Droite vectorielle, plan vectoriel.

- Déf : Famille génératrice d'un espace vectoriel.

– Th : Soit F une famille génératrice d'un espace vectoriel E. Les familles suivantes restent des familles génératrices de E :

- en échangeant deux vecteurs.

## L9 p. 4, lignes 133-159
- Déf : Sous espaces vectoriels supplémentaires dans $E$.

- Th : Caractérisation de sous-espaces vectoriels supplémentaires de $E$ par unicité de la décomposition.

- Th : $F$ et $G$ sont deux sous-espaces vectoriels supplémentaires de $E \Leftrightarrow E = F + G$ et $F \cap G = \{0\}$.

### SAVOIR-FAIRE

- Démontrer que $F$ est un sous-espace vectoriel de $E$ car $0 \in F$ et $F$ stable par combinaison linéaire.

- Justifier que $F$ n'est pas un sous-espace vectoriel de $E$ en montrant que $0 \notin F$.

- Justifier que $F$ n'est pas un sous-espace vectoriel de $E$ en trouvant une combinaison linéaire de vecteurs de $F$ qui n'est pas dans $F$.

- Justifier que $F$ est un sous-espace vectoriel de $\mathbf{K}^n$ en reconnaissant un hyperplan.

- Justifier que $F$ est un sous-espace vectoriel en reconnaissant une intersection de sous-espaces vectoriels.

- Justifier que $F$ est un sous-espace vectoriel en montrant qu'il est engendré par une famille finie de vecteurs.

- Déterminer une famille génératrice d'un espace vectoriel.

- Justifier qu'un vecteur appartient à $F + G$.

- Justifier qu'une somme de sous-espaces vectoriels est directe.

- Justifier que deux sous-espaces vectoriels sont en somme directe dans un espace vectoriel par unicité de la décomposition.

## L9 p. 6, lignes 338-474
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

Pour démontrer qu'un ensemble $F$ est un $K$ -espace vectoriel, on démontre que c'est un sous-espace vectoriel d'un $K$ -espace vectoriel qui le contient. Il existe plusieurs méthodes pour y arriver.

### 2.2. Caractérisation

Pour démontrer qu'un ensemble $F$ est un $K$ -espace vectoriel, on démontre que c'est un sous-espace vectoriel d'un $K$ -espace vectoriel connu. Afin de ne pas redémontrer les 10 propriétés, on va se contenter de démontrer que :

- $F$ n'est pas vide (qu'il contient le vecteur nul).

- $F$ est stable par combinaison linéaire (c'est-à-dire que si $u$ et $v$ sont dans $F$, alors toute combinaison linéaire de $u$ et $v$ l'est aussi.

Théorème (Méthode 1)

Soit E un K-espace vectoriel et  $F \subset E$.

F est un sous-espace vectoriel de E si

①  $F \neq \varnothing$.

②  $\forall (u; v) \in F^{2}, \forall (\lambda; \mu) \in K^{2}, \lambda u + \mu v \in F.$

F est non vide. On parle de la non-vacuité de F.
↔
↔ F est stable par combinaison linéaire.
On parle de la stabilité par combinaison linéaire de F.

Remarques : • Quand cela n'est pas immédiat, l'hypothèse « $F \subset E$ » est à vérifier.

Dans la définition $F = \{f \in \mathfrak{F}(\mathbb{R};\mathbb{R}) / f' + f = 0\}$, il est évident que $F$ est une partie de $\mathfrak{F}(\mathbb{R};\mathbb{R})$, par définition-même de $F$. Dans la définition $F = \{P \in K[X] / \tilde{P}(1) = 0 \text{ et } 4P(X) = (X - 1)P'(X) + P''(X)\}$, il est évident que $F$ est une partie de $K[X]$, par définition-même de $F$, mais démontrer que $P \in K_4[X]$ est loin d'être évident!
- Pour vérifier que $F$ est non vide, on vérifiera qu'il contient le vecteur pul de $F$.

- Pour vérifier que $F$ est non vide, on vérifiera qu'il contient le vecteur nul de $E$.

- Un ensemble qui ne contient pas le vecteur nul n'est pas un espace vectoriel.

Méthode

Soit $E$ un espace vectoriel. Soit $F$ un sous-ensemble de $E$.

Pour démontrer qu'un ensemble $F$ n'est pas un espace vectoriel de $E$, on vérifie si le vecteur nul appartient ou non à $F$.

(i) si $\mathbf{0}_E \notin F$, on conclut que $F$ n'est pas un sous-espace vectoriel de $E$.

(ii) si $\mathbf{0}_E \in F$, on cherche une combinaison linéaire de deux vecteurs $u$ et $v$ de $F$, fixes, la plus simple possible qui n'est pas dans $F$.

### Théorème

L'ensemble $K_{n}[X]$ des polynômes de degrés inférieurs ou égaux à n, à coefficients dans K, est un K-espace vectoriel, sous-espace vectoriel de K[X].

<!-- p. 8 -->
```txt
Soit E un K-espace vectoriel.
• L'intersection de deux sous-espaces vectoriels de E est un sous-espace vectoriel de E.
• Soit n ∈ N, n ≥ 2. L'intersection de n sous-espaces vectoriels de E est un sous-espace vectoriel de E.

Méthode 3
Pour démontrer qu'un ensemble F est un sous-espace vectoriel d'un espace vectoriel E, on peut démontrer que F est l'intersection de sous-espaces vectoriels de E.

ATTENTION !! !!!!
Il n'y a aucun théorème sur la réunion de deux sous-espaces vectoriels.

4. Sous-espace vectoriel engendré par une famille finie de vecteurs
4. 1. Vect

Théorème : Sous-espace vectoriel engendré par une famille finie de vecteurs
Soit n ∈ N*. Soit E un K-espace vectoriel et u₁, u₂, ..., uₙ, des vecteurs de E.
L'ensemble des combinaisons linéaires de u₁, u₂, ..., uₙ est un sous-espace vectoriel de E.

Vocabulaire et caractérisation
L'ensemble des combinaisons linéaires des vecteurs u₁, u₂, ..., uₙ est appelé espace vectoriel engendré par (u₁, u₂, ..., uₙ). On le note Vect(u₁, u₂, ..., uₙ).
(u₁ ; ... ; uₙ) est appelée famille génératrice de Vect(u₁ ; ... ; uₙ).
ie Vect(u₁, u₂, ..., uₙ) = {a₁u₁ + a₂u₂ + ... + aₙuₙ / (a₁ , a₂ , ..., aₙ) ∈ Kⁿ}.
= {u ∈ E / ∃ (a₁ , a₂ , ..., aₙ) ∈ Kⁿ, u = a₁u₁ + a₂u₂ + ... + aₙuₙ}.
Autrement dit, on a la caractérisation suivante :
u ∈ Vect(u₁, u₂, ..., uₙ) ⇔ ∃ (a₁ , a₂ , ..., aₙ) ∈ Kⁿ, u = a₁u₁ + a₂u₂ + ... + aₙuₙ.
On peut aussi donner un nom à la famille de vecteurs, par exemple ℤ. Et définir ainsi Vect(ℤ).
Remarque : Il faudra alors faire très attention à bien former ses lettres en écrivant par exemple F = Vect(ℤ).

Conséquences immédiates
Soit E un K-espace vectoriel.
• Soit u ∈ E. Vect(u) = {au / a ∈ K} est un sous-espace vectoriel de E.
C'est une droite vectorielle de E.
• Soit (u ; v) ∈ E². Vect(u ; v) = {au + bv / (a ; b) ∈ K²} est un sous-espace vectoriel de E.
C'est un plan vectoriel de E.

Méthode 4
Pour démontrer qu'un ensemble F est un sous-espace vectoriel d'un K-espace vectoriel E, on peut démontrer que F est engendré par des vecteurs de E.
Autrement dit, que tout vecteur de F s'écrit comme combinaison linéaire de vecteurs de E.
On prend un vecteur quelconque de F et on cherche à le décomposer comme une combinaison linéaire de vecteurs fixes de E.

Définition : Droite vectorielle
Soit E un K-espace vectoriel.
On appelle droite vectorielle de E, tout ensemble de vecteurs engendré par un seul vecteur non nul de E.

Définition : Plan vectoriel
Soit E un K-espace vectoriel.
On appelle plan vectoriel de E, tout ensemble de vecteurs engendré par deux vecteurs de E,
vecteurs n'appartenant pas à la même droite vectorielle.
```

### 3. Intersection de sous-espaces vectoriels

### 4. 2. Famille génératrice d'un espace vectoriel

Définition : Famille génératrice d'un espace vectoriel

## L10 p. 20, lignes 521-537
L'ensemble $M_{n,p}(\mathbb{R})$ des matrices à n lignes et p colonnes à coefficients dans R est muni d'une structure de R-espace vectoriel. La loi interne est l'addition de deux matrices. La loi externe est la multiplication d'une matrice par un scalaire. L'élément neutre pour la loi interne est la matrice nulle (tous les coefficients sont nuls). Le symétrique de la matrice $A = (a_{i,j})$ est la matrice $(-a_{i,j})$. De même, l'ensemble $M_{n,p}(\mathbb{K})$ des matrices à coefficients dans K est un K-espace vectoriel.

Autres exemples :

<!-- p. 21 -->
1. L'espace vectoriel $\mathbb{R}[X]$ des polynômes $P(X)=a_{n}X^{n}+\cdots+a_{2}X^{2}+a_{1}X+a_{0}$. L'addition est l'addition de deux polynômes $P(X)+Q(X)$, la multiplication par un scalaire $\lambda\in\mathbb{R}$ est $\lambda\cdot P(X)$. L'élément neutre est le polynôme nul. L'opposé de $P(X)$ est $-P(X)$.

2. L'ensemble des fonctions continues de $\mathbb{R}$ dans $\mathbb{R}$ ; l'ensemble des fonctions dérivables de $\mathbb{R}$ dans $\mathbb{R},\ldots$

3. C est un R-espace vectoriel : addition $z + z'$ de deux nombres complexes, multiplication $\lambda z$ par un scalaire $\lambda \in R$. L'élément neutre est le nombre complexe 0 et le symétrique du nombre complexe z est -z.

### 2.3. Règles de calcul

Proposition 2.

Soit $E$ un espace vectoriel sur un corps $\mathbb{K}$. Soient $u \in E$ et $\lambda \in \mathbb{K}$. Alors on $a$ :

## L10 p. 22, lignes 600-751
(g) L'ensemble des fonctions de classe $\mathcal{C}^{2}$ vérifiant $f'' + f = 0$.

(h) L'ensemble des fonctions continues sur $[0,1]$ vérifiant $\int_0^1 f(x)\sin x dx = 0$.

(i) L'ensemble des matrices $\left( \begin{array}{cc}a & b\\ c & d \end{array} \right)\in M_2(\mathbb{R})$ vérifiant $a + d = 0$.

2. Prouver les propriétés de la soustraction : $\lambda \cdot (u - v) = \lambda \cdot u - \lambda \cdot v$ et $(\lambda - \mu) \cdot u = \lambda \cdot u - \mu \cdot u$.

### 3. Sous-espace vectoriel (début)

Il est vite fatiguant de vérifier les 8 axiomes qui font d'un ensemble un espace vectoriel. Heureusement, il existe une manière rapide et efficace de prouver qu'un ensemble est un espace vectoriel : grâce à la notion de sous-espace vectoriel.

### 3.1. Définition d'un sous-espace vectoriel

### Définition 2.

Soit $E$ un $\mathbb{K}$ -espace vectoriel. Une partie $F$ de $E$ est appelée un sous-espace vectoriel si :

- $0_{E} \in F$,

- $u + v \in F$ pour tous $u, v \in F$,

- $\lambda \cdot u \in F$ pour tout $\lambda \in \mathbb{K}$ et tout $u \in F$.

### Remarque.

Expliquons chaque condition.

- La première condition signifie que le vecteur nul de $E$ doit aussi être dans $F$. En fait il suffit même de prouver que $F$ est non vide.

- La deuxième condition, c'est dire que $F$ est stable pour l'addition : la somme $u + v$ de deux vecteurs $u, v$ de $F$ est bien sûr un vecteur de $E$ (car $E$ est un espace vectoriel), mais ici on exige que $u + v$ soit un élément de $F$.

- La troisième condition, c'est dire que $F$ est stable pour la multiplication par un scalaire.

Exemple 7 (Exemples immédiats).

1. L'ensemble $F = \left\{(x, y) \in \mathbb{R}^2 \mid x + y = 0\right\}$ est un sous-espace vectoriel de $\mathbb{R}^2$. En effet :

(a) $(0,0)\in F,$

(b) si $u = (x_{1}, y_{1})$ et $v = (x_{2}, y_{2})$ appartiennent à F, alors $x_{1} + y_{1} = 0$ et $x_{2} + y_{2} = 0$ donc $(x_{1} + x_{2}) +$

$(y_{1} + y_{2}) = 0$ et ainsi $u + v = (x_{1} + x_{2},y_{1} + y_{2})$ appartient à $F$,

(c) si $u = (x, y) \in F$ et $\lambda \in R$, alors $x + y = 0$ donc $\lambda x + \lambda y = 0$, d'où $\lambda u \in F$.

<!-- p. 23 -->
![Figure](figures/ev-dim-finie-appli-3-p23-1.jpg)

2. L'ensemble des fonctions continues sur $\mathbb{R}$ est un sous-espace vectoriel de l'espace vectoriel des fonctions de $\mathbb{R}$ dans $\mathbb{R}$. Preuve : la fonction nulle est continue ; la somme de deux fonctions continues est continue ; une constante fois une fonction continue est une fonction continue.

3. L'ensemble des suites réelles convergentes est un sous-espace vectoriel de l'espace vectoriel des suites réelles.

Voici des sous-ensembles qui ne sont pas des sous-espaces vectoriels.

### Exemple 8.

1. L'ensemble $F_1 = \left\{(x, y) \in \mathbb{R}^2 \mid x + y = 2\right\}$ n'est pas un sous-espace vectoriel de $\mathbb{R}^2$. En effet le vecteur nul (0, 0) n'appartient pas à $F_1$.

2. L'ensemble $F_2 = \left\{(x, y) \in \mathbb{R}^2 \mid x = 0 \text{ ou } y = 0\right\}$ n'est pas un sous-espace vectoriel de $\mathbb{R}^2$. En effet les vecteurs $u = (1, 0)$ et $v = (0, 1)$ appartiennent à $F_2$, mais pas le vecteur $u + v = (1, 1)$.

3. L'ensemble $F_3 = \left\{(x, y) \in \mathbb{R}^2 \mid x \geqslant 0 \text{ et } y \geqslant 0\right\}$ n'est pas un sous-espace vectoriel de $\mathbb{R}^2$. En effet le vecteur $u = (1, 1)$ appartient à $F_3$ mais, pour $\lambda = -1$, le vecteur $-u = (-1, -1)$ n'appartient pas à $F_3$.

![Figure](figures/ev-dim-finie-appli-3-p23-2.jpg)

### 3.2. Un sous-espace vectoriel est un espace vectoriel

La notion de sous-espace vectoriel prend tout son intérêt avec le théorème suivant : un sous-espace vectoriel est lui-même un espace vectoriel. C'est ce théorème qui va nous fournir plein d'exemples d'espaces vectoriels.

### Théorème 1.

Soient $E$ un $\mathbb{K}$ -espace vectoriel et $F$ un sous-espace vectoriel de $E$. Alors $F$ est lui-même un $\mathbb{K}$ -espace vectoriel pour les lois induites par $E$.

Méthodologie. Pour répondre à une question du type « L'ensemble F est-il un espace vectoriel ? », une façon efficace de procéder est de trouver un espace vectoriel E qui contient F, puis prouver que F est un sous-espace vectoriel de E. Il y a seulement trois propriétés à vérifier au lieu de huit!

<!-- p. 24 -->
### Exemple 9.

1. Est-ce que l'ensemble des fonctions paires (puis des fonctions impaires) forme un espace vectoriel (sur R avec les lois usuelles sur les fonctions)?

Notons $\mathcal{P}$ l'ensemble des fonctions paires et $\mathcal{I}$ l'ensemble des fonctions impaires. Ce sont deux sous-ensembles de l'espace vectoriel $\mathcal{F}(\mathbb{R},\mathbb{R})$ des fonctions.

$$
\begin{array}{l} \mathcal {P} = \left\{f \in \mathcal {F} (\mathbb {R}, \mathbb {R}) \mid \forall x \in \mathbb {R}, f (-x) = f (x) \right\} \\ \mathcal {I} = \left\{f \in \mathcal {F} (\mathbb {R}, \mathbb {R}) \mid \forall x \in \mathbb {R}, f (-x) = -f (x) \right\} \end{array}
$$

$\mathcal{P}$ et $\mathcal{I}$ sont des sous-espaces vectoriels de $\mathcal{F}(\mathbb{R},\mathbb{R})$. C'est très simple à vérifier, par exemple pour $\mathcal{P}$ :

(a) la fonction nulle est une fonction paire,

(b) $\mathrm{si}f,g\in \mathcal{P}$ alors $f + g\in \mathcal{P}$,

(c) si $f \in \mathcal{P}$ et si $\lambda \in \mathbb{R}$ alors $\lambda f \in \mathcal{P}$.

Par le théorème 1, P est un espace vectoriel (de même pour I).

2. Est-ce que l'ensemble $\mathcal{S}_n$ des matrices symétriques de taille $n$ est un espace vectoriel (sur $\mathbb{R}$ avec les lois usuelles sur les matrices)?

$S_{n}$ est un sous-ensemble de l'espace vectoriel $M_{n}(\mathbb{R})$. Et c'est même un sous-espace vectoriel. Il suffit en effet de vérifier que la matrice nulle est symétrique, que la somme de deux matrices symétriques est encore symétrique et finalement que le produit d'une matrice symétrique par un scalaire est une matrice symétrique. Par le théorème 1, $S_{n}$ est un espace vectoriel.

Preuve du théorème 1. Soit F un sous-espace vectoriel d'un espace vectoriel $(E, +, \cdot)$. La stabilité de F pour les deux lois permet de munir cet ensemble d'une loi de composition interne et d'une loi de composition externe, en restreignant à F les opérations définies dans E. Les propriétés de commutativité et d'associativité de l'addition, ainsi que les quatre axiomes relatifs à la loi externe sont vérifiés, car ils sont satisfaits dans E donc en particulier dans F, qui est inclus dans E.

L'existence d'un élément neutre découle de la définition de sous-espace vectoriel. Il reste seulement à justifier que si $u \in F$, alors son symétrique — $u$ appartient à $F$.

Fixons $u \in F$. Comme on a aussi $u \in E$ et que $E$ est un espace vectoriel alors il existe un élément de $E$, noté $-u$, tel que $u + (-u) = 0_E$. Comme $u$ est élément de $F$, alors pour $\lambda = -1$, $(-1)u \in F$. Et ainsi $-u$ appartient à $F$.

Un autre exemple d'espace vectoriel est donné par l'ensemble des solutions d'un système linéaire homogène. Soit AX = 0 un système de n équations à p inconnues :

$$
\left( \begin{array}{ccc} a_{11} & \ldots & a_{1 p} \\ \vdots & & \vdots \\ a_{n 1} & \ldots & a_{n p} \end{array} \right) \left( \begin{array}{c} x_{1} \\ \vdots \\ x_{p} \end{array} \right) = \left( \begin{array}{c} 0 \\ \vdots \\ 0 \end{array} \right)
$$

On a alors

### Théorème 2.

Soit $A \in M_{n,p}(\mathbb{R})$. Soit AX = 0 un système d'équations linéaires homogènes à p variables. Alors l'ensemble des vecteurs solutions est un sous-espace vectoriel de $R^{p}$.

Démonstration. Soit $F$ l'ensemble des vecteurs $X \in \mathbb{R}^{p}$ solutions de l'équation $AX = 0$. Vérifions que $F$ est un sous-espace vectoriel de $\mathbb{R}^{p}$.

- Le vecteur 0 est un élément de $F$.

- $F$ est stable par addition: si $X$ et $X'$ sont des vecteurs solutions, alors $AX = 0$ et $AX' = 0$, donc $A(X + X') = AX + AX' = 0$, et ainsi $X + X' \in F$.

<!-- p. 25 -->
- $F$ est stable par multiplication par un scalaire: si $X$ est un vecteur solution, on a aussi $A(\lambda X) = \lambda (AX) = \lambda 0 = 0$, ceci pour tout $\lambda \in \mathbb{R}$. Donc $\lambda X \in F$.

Exemple 10.

Considérons le système

$$
\left( \begin{array}{ccc} 1 & -2 & 3 \\ 2 & -4 & 6 \\ 3 & -6 & 9 \end{array} \right) \left( \begin{array}{c} x \\ y \\ z \end{array} \right) = \left( \begin{array}{c} 0 \\ 0 \\ 0 \end{array} \right).
$$

L'ensemble des solutions $F \subset \mathbb{R}^{3}$ de ce système est :

$$
F = \left\{\left(x = 2 s - 3 t, y = s, z = t\right) \mid s, t \in \mathbb {R} \right\}.
$$

Par le théorème 2, F est un sous-espace vectoriel de $R^{3}$. Donc par le théorème 1, F est un espace vectoriel. Une autre façon de voir les choses est d'écrire que les éléments de F sont ceux qui vérifient l'équation $(x = 2y - 3z)$. Autrement dit, F est d'équation $(x - 2y + 3z = 0)$. L'ensemble des solutions F est donc un plan passant par l'origine. Nous avons déjà vu que ceci est un espace vectoriel.

Mini-exercices.

Parmi les ensembles suivants, reconnaître ceux qui sont des sous-espaces vectoriels :

1. $\{(x,y,z)\in \mathbb{R}^3\mid x + y = 0\}$

2. $\{(x,y,z,t)\in \mathbb{R}^4\mid x = t$ et $y = z\}$

## L10 p. 26, lignes 848-932
équivaut au système

$$
\left\{ \begin{array}{r c l} 4 & = & \lambda + 6 \mu \\ -1 & = & 2 \lambda + 4 \mu \\ 8 & = & -\lambda + 2 \mu . \end{array} \right.
$$

Or ce système n'a aucune solution. Donc il n'existe pas $\lambda, \mu \in \mathbb{R}$ tels que $w = \lambda u + \mu v$.

### 4.2. Caractérisation d'un sous-espace vectoriel

Théorème 3 (Caractérisation d'un sous-espace par la notion de combinaison linéaire).

Soient E un K-espace vectoriel et F une partie non vide de E. F est un sous-espace vectoriel de E si et seulement si

$$
\lambda u + \mu v \in F \quad \text { pour tous } u, v \in F \quad \text { et tous } \lambda , \mu \in \mathbb {K}.
$$

Autrement dit si et seulement si toute combinaison linéaire de deux éléments de F appartient à F.

Démonstration.

<!-- p. 27 -->
- Supposons que $F$ soit un sous-espace vectoriel. Et soient $u, v \in F$, $\lambda, \mu \in \mathbb{K}$. Alors par la définition de sous-espace vectoriel: $\lambda u \in F$ et $\mu v \in F$ et ainsi $\lambda u + \mu v \in F$.

- Réciproquement, supposons que pour chaque $u, v \in F$, $\lambda, \mu \in \mathbb{K}$ on a $\lambda u + \mu v \in F$.

— Comme F n'est pas vide, soient $u, v \in F$. Posons $\lambda = \mu = 0$. Alors $\lambda u + \mu v = 0_E \in F$.

— Si $u, v \in F$, alors en posant $\lambda = \mu = 1$ on obtient $u + v \in F$.

— Si $u \in F$ et $\lambda \in \mathbb{K}$ (et pour n'importe quel $\nu$, en posant $\mu = 0$ ), alors $\lambda u \in F$.

### 4.3. Intersection de deux sous-espaces vectoriels

### Proposition 3 (Intersection de deux sous-espaces).

Soient F, G deux sous-espaces vectoriels d'un K-espace vectoriel E. L'intersection $F \cap G$ est un sous-espace vectoriel de E.

On démontrerait de même que l'intersection $F_{1} \cap F_{2} \cap F_{3} \cap \cdots \cap F_{n}$ d'une famille quelconque de sous-espaces vectoriels de E est un sous-espace vectoriel de E.

Démonstration. Soient F et G deux sous-espaces vectoriels de E.

- $0_E \in F$, $0_E \in G$ car $F$ et $G$ sont des sous-espaces vectoriels de $E$ ; donc $0_E \in F \cap G$.

- Soient $u$ et $v$ deux vecteurs de $F \cap G$. Comme $F$ est un sous-espace vectoriel, alors $u, v \in F$ implique $u + v \in F$. De même $u, v \in G$ implique $u + v \in G$. Donc $u + v \in F \cap G$.

- Soient $u \in F \cap G$ et $\lambda \in \mathbb{K}$. Comme $F$ est un sous-espace vectoriel, alors $u \in F$ implique $\lambda u \in F$. De même $u \in G$ implique $\lambda u \in G$. Donc $\lambda u \in F \cap G$.

Conclusion : $F \cap G$ est un sous-espace vectoriel de E.

### Exemple 14.

Soit D le sous-ensemble de $R^{3}$ défini par :

$$
\mathscr {D} = \left\{(x, y, z) \in \mathbb {R}^{3} \mid x + 3 y + z = 0 \text {et} x - y + 2 z = 0 \right\}.
$$

Est-ce que $\mathcal{D}$ est sous-espace vectoriel de $\mathbb{R}^3$ ? L'ensemble $\mathcal{D}$ est l'intersection de $F$ et $G$, les sous-ensembles de $\mathbb{R}^3$ définis par :

$$
\begin{array}{r l} & F = \left\{(x, y, z) \in \mathbb {R}^{3} | x + 3 y + z = 0 \right\} \\ & G = \left\{(x, y, z) \in \mathbb {R}^{3} | x - y + 2 z = 0 \right\} \end{array}
$$

![Figure](figures/ev-dim-finie-appli-3-p27-2.jpg)

Ce sont deux plans passant par l'origine, donc des sous-espaces vectoriels de $R^{3}$. Ainsi $D = F \cap G$ est un sous-espace vectoriel de $R^{3}$, c'est une droite vectorielle.

<!-- p. 28 -->
### Remarque.

La réunion de deux sous-espaces vectoriels de E n'est pas en général un sous-espace vectoriel de E. Prenons par exemple $E = R^{2}$. Considérons les sous-espaces vectoriels $F = \left\{(x, y) \mid x = 0\right\}$ et $G = \left\{(x, y) \mid y = 0\right\}$. Alors $F \cup G$ n'est pas un sous-espace vectoriel de $R^{2}$. Par exemple, $(0, 1) + (1, 0) = (1, 1)$ est la somme d'un élément de F et d'un élément de G, mais n'est pas dans $F \cup G$.

![Figure](figures/ev-dim-finie-appli-3-p28-1.jpg)

Mini-exercices.

1. Peut-on trouver $t \in \mathbb{R}$ tel que les vecteurs $\binom{-2}{\sqrt{2}}_{t}$ et $\binom{-4\sqrt{2}}{4t}_{2\sqrt{2}}$ soient colinéaires?

2. Peut-on trouver $t \in \mathbb{R}$ tel que le vecteur $\begin{pmatrix} 1 \\ 3t \\ t \end{pmatrix}$ soit une combinaison linéaire de $\begin{pmatrix} 1 \\ 3 \\ 2 \end{pmatrix}$ et $\begin{pmatrix} -1 \\ 1 \\ -1 \end{pmatrix}$ ?

### 5. Sous-espace vectoriel (fin)

## L10 p. 32, lignes 1112-1204
$$
g (x) = \frac {f (x) + f (-x)}{2} \quad \text { et } \quad h (x) = \frac {f (x) - f (-x)}{2}.
$$

Synthèse. Pour $f \in \mathcal{F}(\mathbb{R}, \mathbb{R})$, on définit deux fonctions $g, h$ par $g(x) = \frac{f(x) + f(-x)}{2}$ et $h(x) = \frac{f(x) - f(-x)}{2}$. Alors d'une part $f(x) = g(x) + h(x)$ et d'autre part $g \in \mathcal{P}$ (vérifier $g(-x) = g(x)$ ) et $h \in \mathcal{I}$ (vérifier $h(-x) = -h(x)$ ). Bilan : $\mathcal{P} + \mathcal{I} = \mathcal{F}(\mathbb{R}, \mathbb{R})$.

En conclusion, P et I sont en somme directe dans $\mathcal{F}(\mathbb{R},\mathbb{R}) : \mathcal{P} \oplus \mathcal{I} = \mathcal{F}(\mathbb{R},\mathbb{R})$. Notez que, comme le prouvent nos calculs, les g et h obtenus sont uniques.

### 5.3. Sous-espace engendré

Théorème 4 (Théorème de structure de l'ensemble des combinaisons linéaires).

Soit $\{v_{1},\ldots,v_{n}\}$ un ensemble fini de vecteurs d'un $\mathbb{K}$ -espace vectoriel E. Alors :

- L'ensemble des combinaisons linéaires des vecteurs $\{v_1, \ldots, v_n\}$ est un sous-espace vectoriel de $E$.

- C'est le plus petit sous-espace vectoriel de $E$ (au sens de l'inclusion) contenant les vecteurs $\nu_{1},\ldots,\nu_{n}$.

Notation. Ce sous-espace vectoriel est appelé sous-espace engendré par $v_{1}, \ldots, v_{n}$ et est noté Vect( $v_{1}, \ldots, v_{n}$ ). On a donc

<!-- p. 33 -->
### Remarque.

- Dire que $\operatorname{Vect}(v_1, \ldots, v_n)$ est le plus petit sous-espace vectoriel de $E$ contenant les vecteurs $v_1, \ldots, v_n$ signifie que si $F$ est un sous-espace vectoriel de $E$ contenant aussi les vecteurs $v_1, \ldots, v_n$ alors $\operatorname{Vect}(v_1, \ldots, v_n) \subset F$.

- Plus généralement, on peut définir le sous-espace vectoriel engendré par une partie $\mathcal{V}$ quelconque (non nécessairement finie) d'un espace vectoriel : Vect $\mathcal{V}$ est le plus petit sous-espace vectoriel contenant $\mathcal{V}$.

### Exemple 20.

1. E étant un K-espace vectoriel, et u un élément quelconque de E, l'ensemble $\operatorname{Vect}(u) = \{\lambda u \mid \lambda \in \mathbb{K}\}$ est le sous-espace vectoriel de E engendré par u. Il est souvent noté Ku. Si u n'est pas le vecteur nul, on parle d'une droite vectorielle.

![Figure](figures/ev-dim-finie-appli-3-p33-1.jpg)

![Figure](figures/ev-dim-finie-appli-3-p33-2.jpg)

2. Si u et v sont deux vecteurs de E, alors $\operatorname{Vect}(u,v)=\left\{\lambda u+\mu v \mid \lambda,\mu\in\mathbb{K}\right\}$. Si u et v ne sont pas colinéaires, alors $\operatorname{Vect}(u,v)$ est un plan vectoriel.

3. Soient $u = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$ et $v = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$ deux vecteurs de $\mathbb{R}^3$. Déterminons $\mathcal{P} = \mathrm{Vect}(u, v)$.

$$
\begin{array}{r c l} \binom{x}{y}_{z} \in \mathrm{Vect} (u, v) & \Longleftrightarrow & \binom{x}{y}_{z} = \lambda u + \mu v \quad \text {pour certains} \lambda , \mu \in \mathbb {R} \\ & \Longleftrightarrow & \binom{x}{y}_{z} = \lambda \binom{1}{1}_{1} + \mu \binom{1}{2}_{3} \\ & \Longleftrightarrow & \left\{ \begin{array}{r c l} x & = & \lambda + \mu \\ y & = & \lambda + 2 \mu \\ z & = & \lambda + 3 \mu \end{array} \right. \end{array}
$$

Nous obtenons bien une équation paramétrique du plan P passant par l'origine et contenant les vecteurs u et v. On sait en trouver une équation cartésienne : $(x - 2y + z = 0)$.

### Exemple 21.

Soient $E$ l'espace vectoriel des applications de $\mathbb{R}$ dans $\mathbb{R}$ et $f_{0}, f_{1}, f_{2}$ les applications définies par :

$$
\forall x \in \mathbb {R} \qquad f_{0} (x) = 1, f_{1} (x) = x \text {et} f_{2} (x) = x^{2}.
$$

Le sous-espace vectoriel de E engendré par $\{f_{0}, f_{1}, f_{2}\}$ est l'espace vectoriel des fonctions polynômes f de degré inférieur ou égal à 2, c'est-à-dire de la forme $f(x) = ax^{2} + bx + c$.

Méthodologie. On peut démontrer qu'une partie F d'un espace vectoriel E est un sous-espace vectoriel de E en montrant que F est égal à l'ensemble des combinaisons linéaires d'un nombre fini de vecteurs de E.

### Exemple 22.

Est-ce que $F = \left\{(x, y, z) \in \mathbb{R}^3 \mid x - y - z = 0\right\}$ est un sous-espace vectoriel de $\mathbb{R}^3$ ?

Un triplet de $R^{3}$ est élément de F si et seulement si $x = y + z$. Donc u est élément de F si et seulement s'il peut s'écrire $u = (y + z, y, z)$. Or, on a l'égalité

$$
(y + z, y, z) = y (1, 1, 0) + z (1, 0, 1).
$$

Donc $F$ est l'ensemble des combinaisons linéaires de $\{(1,1,0),(1,0,1)\}$. C'est le sous-espace vectoriel engendré par $\{(1,1,0),(1,0,1)\} : F = \text{Vect}\{(1,1,0),(1,0,1)\}$. C'est bien un plan vectoriel (un plan passant par l'origine).

<!-- p. 34 -->
Preuve du théorème 4.

1. On appelle $F$ l'ensemble des combinaisons linéaires des vecteurs $\{v_{1},\ldots,v_{n}\}$.

(a) $0_{E} \in F$ car F contient la combinaison linéaire particulière $0\nu_{1} + \cdots + 0\nu_{n}$.

(b) Si $u, v \in F$ alors il existe $\lambda_{1}, \ldots, \lambda_{n} \in K$ tels que $u = \lambda_{1}v_{1} + \cdots + \lambda_{n}v_{n}$ et $\mu_{1}, \ldots, \mu_{n} \in K$ tels que $v = \mu_{1}v_{1} + \cdots + \mu_{n}v_{n}$. On en déduit que $u + v = (\lambda_{1} + \mu_{1})v_{1} + \cdots + (\lambda_{n} + \mu_{n})v_{n}$ appartient bien à F.

(c) De même, $\lambda \cdot u = (\lambda \lambda_{1}) v_{1} + \cdots + (\lambda \lambda_{n}) v_{n} \in F$.

Conclusion : F est un sous-espace vectoriel.

2. Si G est un sous-espace vectoriel contenant $\{v_{1},\ldots,v_{n}\}$, alors il est stable par combinaison linéaire; il contient donc toute combinaison linéaire des vecteurs $\{v_{1},\ldots,v_{n}\}$. Par conséquent F est inclus dans G : F est le plus petit sous-espace (au sens de l'inclusion) contenant $\{v_{1},\ldots,v_{n}\}$.

### Mini-exercices.

1. Trouver des sous-espaces vectoriels distincts F et G de $R^{3}$ tels que

(a) $F + G = R^{3}$ et $F \cap G \neq \{0\}$ ;

## L11 p. 6, lignes 250-388
### II Sous-espaces vectoriels

Exo22.2

Exo22.3

Exo22.4

### 1 Définition et exemples

Définition 5

On dit qu'une partie $F$ de $E$ est un sous-espace vectoriel de $E$ si :

- $0_{E} \in F$ ;

- $F$ est stable par addition: $\forall (x,y)\in F^2$ $x + y\in F$

- $F$ est stable par multiplication par un scalaire: $\forall \lambda \in \mathbb{K} \quad \forall x \in F \quad \lambda x \in F$.

### Remarques

- Ces conditions sont équivalentes à chacune des deux formes suivantes :

$$
\begin{array}{r l r} {0_{E} \in F} & {\quad \mathrm{et} \qquad \forall \lambda \in \mathbb {K}} & {\forall (x, y) \in F^{2} \quad \lambda x + y \in F.} \\ {0_{E} \in F} & {\quad \mathrm{et} \qquad \forall (\lambda , \mu) \in \mathbb {K}^{2}} & {\forall (x, y) \in F^{2} \quad \lambda x + \mu y \in F.} \end{array}
$$

- Une récurrence immédiate montre qu'un sous-espace vectoriel est stable par combinaison linéaire.

- Les parties $E$ et $\{0_E\}$ sont des sous-espaces vectoriels de $E$ appelés sous-espaces vectoriels triviaux de $E$.

- On obtient une définition équivalente en remplaçant l'axiome « $0_{E} \in F$ » par l'axiome « $F \neq \varnothing$ », mais le moyen le plus simple de montrer que F est non vide reste de vérifier qu'il contient le vecteur nul.

Attention Pour montrer que $F$ est un sous-espace vectoriel de $E$, il ne faut pas oublier de vérifier $F \subset E$.

Ex. 8. Étant donné $(a,b)\in\mathbb{K}^{2}$, l'ensemble $F_{a,b}=\{(x,y)\in\mathbb{K}^{2}:ax+by=0\}$ est un sous-espace vectoriel de $\mathbb{K}^{2}$. En effet, $F_{a,b}$ est une partie de $\mathbb{K}^{2}$ et :

- le vecteur nul $(0,0)$ appartient à $F_{a,b}$ ;

- étant donné $\left((x_{1},y_{1}),(x_{2},y_{2})\right)\in F_{a,b}^{2}$ et $\lambda$ un scalaire, le vecteur $\lambda (x_1,y_1) + (x_2,y_2)$ s'écrit $(\lambda x_{1} + x_{2},\lambda y_{1} + y_{2})$ et l'on a :

$$
a (\lambda x_{1} + x_{2}) + b (\lambda y_{1} + y_{2}) = \lambda \underbrace {(a x_{1} + b y_{1})}_{= 0} + \underbrace {(a x_{2} + b y_{2})}_{= 0} = 0
$$

donc $\lambda(x_{1},y_{1})+(x_{2},y_{2})$ appartient à $F_{a,b}$.

Ex. 9. L'ensemble des fonctions paires est un sous-espace vectoriel de $\mathbb{R}^{\mathbb{R}}$.

Ex. 10. L'ensemble des fonctions nulles en 0 est un sous-espace vectoriel de $\mathbb{K}^{\mathbb{R}}$.

Ex. 11. Soit $a$ une fonction continue sur $\mathbb{R}$. On a montré au chapitre 8 que l'ensemble des fonctions solutions de l'équation différentielle homogène $y' + a(x)y = 0$ est un sous-espace vectoriel de l'espace vectoriel des fonctions de classe $\mathcal{C}^1$ sur $\mathbb{R}$.

Ex. 12. L'ensemble IR des nombres réels et l'ensemble iIR des imaginaires purs sont deux sous-espaces vectoriels du IR-espace vectoriel C.

Ex. 13. En revanche, IR n'est pas un sous-espace vectoriel du C-espace vectoriel C puisque l'on a $1 \in IR$ mais $i = i1 \notin IR$.

<!-- p. 7 -->
### Proposition 5

Soit F un sous-espace vectoriel de E. Par définition, les lois de E induisent sur F une loi de composition interne et une loi externe :

$$
\begin{array}{ccc} F^{2} & \longrightarrow & F \\ (x, y) & \longmapsto & x + y \end{array} \qquad \text {et} \qquad \begin{array}{ccc} \mathbb {K} \times F & \longrightarrow & F \\ (\lambda , x) & \longmapsto & \lambda x. \end{array}
$$

Muni de ces lois induites, le sous-espace vectoriel $F$ est un $\mathbb{K}$ -espace vectoriel.

### Démonstration.

- L'ensemble $F$ est un sous-groupe de $E$ car il contient 0, il est stable par addition et, pour tout $x \in F$, on a $-x = (-1) \cdot x$ donc $-x \in F$.

- Les quatre propriétés concernant la loi externe, qui sont vraies pour les éléments de $E$ le sont a fortiori pour les éléments de $F$.

Les exemples de sous-espaces vectoriels suivants fournissent de nouveaux $\mathbb{K}$ -espaces vectoriels de référence.

Ex. 14. Si $I$ est un intervalle de $\mathbb{R}$ d'intérieur non vide et si $n \in \mathbb{N}$, alors les théorèmes d'analyse montrent que $\mathcal{C}^n(I, \mathbb{R})$ est un sous-espace vectoriel de $\mathbb{R}^I$.

Ex. 15. Étant donné un segment $[a, b]$, l'ensemble $\mathcal{E}([a, b], \mathbb{R})$ des fonctions en escalier sur $[a, b]$ et l'ensemble $\mathcal{CM}([a, b], \mathbb{R})$ des fonctions continues par morceaux sur $[a, b]$ sont des sous-espaces vectoriels de $\mathbb{R}^{[a,b]}$.

Ex. 16. L'ensemble $\mathbb{IK}_{n}[X]$ est un sous-espace vectoriel de $\mathbb{IK}[X]$.

Ex. 17. Les ensembles $\mathcal{S}_{n}(\mathbb{IK})$ (respectivement $\mathcal{A}_{n}(\mathbb{IK})$, $\mathcal{T}_{n}^{+}(\mathbb{IK})$ et $\mathcal{T}_{n}^{-}(\mathbb{IK})$ ) des matrices carrées symétriques (respectivement antisymétriques, triangulaires supérieures, triangulaires inférieures) de taille $n$ sont des sous-espaces vectoriels de $\mathcal{M}_{n}(\mathbb{IK})$.

Point méthode Dans la très grande majorité des cas, pour montrer qu'un ensemble est muni d'une structure d'espace vectoriel, on montre que c'est un sous-espace vectoriel d'un des espaces vectoriels fondamentaux décrits dans la section I.2 de la page 833.

### 2 Opérations sur les sous-espaces vectoriels Intersection de sous-espaces vectoriels

Proposition 6

Si $F_{1}$ et $F_{2}$ sont deux sous-espaces vectoriels de $E$, alors $F_{1} \cap F_{2}$ est un sous-espace vectoriel de $E$.

Démonstration.

- Comme $0 \in F_1$ et $0 \in F_2$, on a $0 \in F_1 \cap F_2$.

- Soit $x$ et $y$ appartenant à $F_1 \cap F_2$ et $\lambda$ un scalaire. Les vecteurs $x$ et $y$ appartiennent à $F_1$ et $F_1$ est un sous-espace vectoriel de $E$, donc $\lambda x + y$ appartient à $F_1$. De même, $\lambda x + y$ appartient à $F_2$. Ainsi $\lambda x + y$ appartient à $F_1 \cap F_2$.

Par suite, l'intersection $F_{1} \cap F_{2}$ est un sous-espace vectoriel de $E$.

<!-- p. 8 -->
Plus généralement, l'intersection d'une famille quelconque (finie ou non) de sous-espaces vectoriels de E est un sous-espace vectoriel de E.

Si $(F_{i})_{i\in I}$ est une famille de sous-espaces vectoriels de $E$, alors $\bigcap_{i\in I}F_{i}$ est un sous-espace vectoriel de $E$. Démonstration page 856

Remarque Si $I$ est l'ensemble vide, alors on a $\bigcap_{i\in I}F_i = \bigcap_{i\in \varnothing}F_i = E$.

Attention La réunion de deux sous-espaces vectoriels n'est pas un sous-espace vectoriel en général!

Plus précisément, étant donné $F$ et $G$ deux sous-espaces vectoriels de $E$, montrons que $F \cup G$ est un sous-espace vectoriel de $E$ si, et seulement si, $F \subset G$ ou $G \subset F$.

- Si $F \subset G$ alors $F \cup G = G$ est évidemment un sous-espace vectoriel. De même, si $G \subset F$ alors $F \cup G = F$ est un sous-espace vectoriel.

- Supposons maintenant que $F \not\subset G$ et $G \not\subset F$, et montrons que $F \cup G$ n'est pas un sous-espace vectoriel.

Comme $F \not\subset G$, il existe $x \in F \setminus G$. De même, il existe $y \in G \setminus F$. Si le vecteur $x + y$ appartenait à $G$ alors en écrivant $x = (x + y) - y$, on aurait $x \in G$, ce qui est faux. Donc $x + y \not\in G$. On montre de manière symétrique que $x + y \not\in F$. Ainsi $x + y \not\in F \cup G$. On en déduit que $F \cup G$ n'est pas stable par somme et n'est donc pas un sous-espace vectoriel.

![Figure](figures/ev-p8-1.jpg)

Attention Le complémentaire d'un sous-espace vectoriel n'est jamais un sous-espace vectoriel car il ne contient pas le vecteur nul.

Somme de deux sous-espaces vectoriels

Définition 6

Étant donné $F_1$ et $F_2$ deux sous-espaces vectoriels de $E$, on appelle somme de $F_1$ et $F_2$, et l'on note $F_1 + F_2$, l'ensemble des vecteurs de $E$ qui s'écrivent comme la somme d'un élément de $F_1$ et d'un élément de $F_2$ :

$$

## L11 p. 11, lignes 552-614
La phase d'analyse fournit l'unicité d'une telle écriture (ce qui prouve que la somme est directe) et celle de synthèse son existence (ce qui montre $F_{1} + F_{2} = E$ ).

Remarque Nous verrons dans le chapitre 24 une autre méthode utilisant la notion de dimension.

<!-- p. 12 -->
### 3 Sous-espaces engendrés

### Sous-espace vectoriel engendré par une partie

### Proposition 11

Soit A une partie de E. Il existe un plus petit (au sens de l'inclusion) sous-espace vectoriel contenant A, que l'on appelle le sous-espace vectoriel engendré par A et que l'on note Vect A.

Démonstration page 857

Principe de démonstration. Considérer l'intersection de tous les sous-espaces vectoriels de E contenant A.

### Remarques

- Par définition, on a $A \subset \operatorname{Vect} A$ et tout sous-espace vectoriel de $E$ contenant $A$ contient $\operatorname{Vect} A$.

- Le sous-espace vectoriel engendré par $\varnothing$ est $\{0\}$.

Proposition 12 (Description du sous-espace engendré par une partie) \_\_\_\_

Si A est une partie de E, alors le sous-espace vectoriel Vect A est l'ensemble des vecteurs qui sont combinaisons linéaires d'éléments de A.

Démonstration page 858

Principe de démonstration. Montrer que l'ensemble F des combinaisons linéaires d'éléments de A est un sous-espace vectoriel de E contenant A et que tout sous-espace vectoriel de E contenant A contient F.

Remarque Si A est non vide, on a :

$$
\operatorname{Vect} A = \left\{\sum_{k = 1}^{n} \lambda_{k} a_{k} \mid n \in \mathbb {N}^{*}, (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {K}^{n}, (a_{1}, \dots , a_{n}) \in A^{n} \right\}.
$$

Ex. 27. Dans le IR-espace vectoriel C :

- le sous-espace vectoriel engendré par $\{1\}$ est IR,

- le sous-espace vectoriel engendré par $\{i\}$ est l'ensemble $i\mathbb{R}$ des imaginaires purs,

- le sous-espace vectoriel engendré par $\{1, i\}$ est égal à $\mathbb{C}$.

Ex. 28. Si $a$ est un vecteur d'un espace vectoriel $E$, alors le sous-espace vectoriel engendré par la partie $\{a\}$ est $\operatorname{Vect}\{a\} = \{\lambda a \mid \lambda \in \mathbb{K}\}$. Dans le cas où $a = 0$, on a $\operatorname{Vect}\{a\} = \operatorname{Vect}\{0\} = \{0\}$.

Définition 9 (Droite vectorielle)

Si $a$ est un vecteur non nul de $E$, alors le sous-espace vectoriel $\operatorname{Vect}\{a\}$ est appelé droite vectorielle engendrée par $a$.

Notation On note aussi $\mathbb{K}a$ la droite vectorielle engendrée par $a$.

<!-- p. 13 -->
### Sous-espace vectoriel engendré par une famille

### Définition 10

Étant donné une famille $\mathcal{A} = (a_i)_{i \in I}$ de vecteurs de $E$, on appelle sous-espace vectoriel engendré par $\mathcal{A}$ le sous-espace vectoriel engendré par la partie $A = \{a_i \mid i \in I\}$. On le note $\operatorname{Vect} \mathcal{A}$.

## L11 p. 13, lignes 621-661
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

$$
\mathbb {K}_{n} [ X ] = \left\{\lambda_{0} + \lambda_{1} X + \dots + \lambda_{n} X^{n} \mid (\lambda_{0}, \lambda_{1}, \dots , \lambda_{n}) \in \mathbb {K}^{n + 1} \right\}.
$$

Point méthode Pour montrer qu'une partie de E en est un sous-espace vectoriel, il peut être efficace de mettre en évidence que c'est le sous-espace vectoriel engendré par une certaine famille.

Ex. 30. Dans $\mathbb{R}^3$, considérons $F = \left\{(x - 2y, 2x + y, 3x - 2y) \mid (x, y) \in \mathbb{R}^2\right\}$. Comme on peut écrire :

$$
F = \left\{x (1, 2, 3) + y (-2, 1,-2) \mid (x, y) \in \mathbb {R}^{2} \right\},
$$

il est immédiat que $F = \text{Vect}(u, v)$ où $u = (1, 2, 3)$ et $v = (-2, 1, -2)$. En particulier, F est un sous-espace vectoriel de $IR^{3}$.

<!-- p. 14 -->
### III Familles de vecteurs

### 1 Parties et familles génératrices

## L11 p. 26, lignes 1298-1320
$$

\* Enfin, on a $\lambda \cdot (f + g) = \lambda \cdot f + \lambda \cdot g$ car, pour tout $t \in \Omega$ :

$$
\bigl (\lambda \cdot (f + g) \bigr) (t) = \lambda \cdot ((f + g) (t)) = \lambda \cdot (f (t) + g (t)) = \lambda \cdot f (t) + \lambda \cdot g (t) = (\lambda \cdot f + \lambda \cdot g) (t).
$$

Proposition 7 Posons $F = \bigcap_{i\in I}F_i$.

- Chaque sous-espace vectoriel $F_{i}$ contient 0, donc leur intersection $F$ aussi.

- Soit $(x,y)\in F^{2}$ et $\lambda\in\mathbb{K}$. Pour tout $i\in I$, on a $x\in F_{i}$ et $y\in F_{i}$ donc, comme $F_{i}$ est un sous-espace vectoriel, $\lambda x+y\in F_{i}$. Par suite, $\lambda x+y$ appartient à $F$.

Ainsi, F est un sous-espace vectoriel.

<!-- p. 27 -->
### Proposition 8

- Par définition, on a $F_{1} + F_{2} \subset E$. De plus :

\* le vecteur nul de E appartient à $F_{1}$ et à $F_{2}$ et l'on a $0 = 0 + 0$ donc $0 \in F_{1} + F_{2}$ ;

## L11 p. 27, lignes 1375-1418
Comme $F_{1}$ et $F_{2}$ sont des sous-espaces vectoriels de E, on a :

$$
x_{1} - y_{1} \in F_{1} \quad \text { et } \quad y_{2} - x_{2} \in F_{2}.
$$

Par suite, $x_{1}-y_{1}=y_{2}-x_{2}\in F_{1}\cap F_{2}$ donc $x_{1}-y_{1}=y_{2}-x_{2}=0$ ; on en déduit $x_{1}=y_{1}$ et $y_{2}=x_{2}$, ce qui prouve l'unicité de la décomposition.

Proposition 11 Soit $(F_{i})_{i\in I}$ la famille de tous les sous-espaces vectoriels de $E$ contenant $A$. Posons $G = \bigcap_{i\in I}F_{i}$.

- L'ensemble $G$ contient $A$, puisque chaque ensemble $F_{i}$ contient $A$.

- D'après la proposition 7 de la page 838, $G$ est un sous-espace vectoriel de $E$.

- Soit $H$ un sous-espace vectoriel de $E$ contenant $A$. Alors, par définition de $(F_i)_{i \in I}$, il existe $i_0 \in I$ tel que $H = F_{i_0}$. Par suite, $G = \bigcap_{i \in I} F_i$ est inclus dans $H$.

Ainsi, G est bien le plus petit sous-espace vectoriel contenant A.

<!-- p. 28 -->
Proposition 12 Notons F l'ensemble des combinaisons linéaires d'éléments de A.

- On a évidemment $F \subset E$.

\* Le vecteur nul appartient à $F$ (il suffit de prendre une combinaison linéaire de la famille vide ou d'une famille quelconque de vecteurs de $A$ avec des scalaires tous nuls).

\* La somme de deux éléments de $F$ est encore une combinaison linéaire d'éléments de $A$ donc appartient à $F$.

\* La multiplication par un scalaire $\lambda$ d'un élément de $F$ est encore une combinaison linéaire d'éléments de $A$ (on multiplie tous les scalaires de la combinaison linéaire par $\lambda$ ) donc appartient à $F$.

Ainsi $F$ est un sous-espace vectoriel de $E$.

- De plus, pour tout $a \in A$, on peut écrire $a = 1 \cdot a$ donc $A \subset F$.

- Enfin, soit $G$ un sous-espace vectoriel de $E$ contenant $A$. Puisque $G$ est stable par combinaison linéaire, on a immédiatement $F \subset G$.

Ainsi, F est bien le plus petit sous-espace vectoriel de E contenant tous les éléments de A, c'est-à-dire le sous-espace vectoriel Vect A.

### Proposition 15

- Supposons la famille $\mathcal{F}$ génératrice de $E$. Tout vecteur de $E$ est alors combinaison linéaire de $\mathcal{F}$, et a fortiori tout vecteur de $\mathcal{G}$.

- Réciproquement, supposons que tout vecteur de $\mathcal{G}$ est combinaison linéaire de $\mathcal{F}$. Ainsi tout vecteur de $\mathcal{G}$ appartient à $\operatorname{Vect}(\mathcal{F})$ donc $\operatorname{Vect}(\mathcal{G}) \subset \operatorname{Vect}(\mathcal{F})$ puisque $\operatorname{Vect}(\mathcal{G})$ est le plus petit sous-espace contenant tous les vecteurs de $\mathcal{G}$. Comme on a $\operatorname{Vect}(\mathcal{G}) = E$, on en déduit $E \subset \operatorname{Vect}(\mathcal{F})$ et ainsi $E = \operatorname{Vect}(\mathcal{F})$.

Proposition 16 Supposons d'abord les vecteurs x et y colinéaires.
