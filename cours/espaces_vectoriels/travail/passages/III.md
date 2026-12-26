# Dossier de la partie III

## Plan

I. Structure d'espace vectoriel
II. Sous-espaces vectoriels
III. Familles finies de vecteurs
  A. Familles génératrices
    1. Définition
    2. Exemples
    3. Propriétés
  B. Familles libres
    1. Définition
    2. Exemples
    3. Familles d'un, deux ou trois vecteurs
    4. Propriétés
  C. Bases
    1. Base et coordonnées
    2. Exemples de bases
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
| III | famille de polynômes échelonnée en degré | $(P_0,\dots,P_n)$ | |
| III | polynômes de Lagrange | $L_k$ | |
| III | points d'interpolation | $a_1,\dots,a_n$ | x_i (L11) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | K désigne R ou C partout (L10 prend un corps quelconque) |
| D2 | toutes | - | applications linéaires, dimension, rang, hyperplans : autres chapitres, ne pas les utiliser dans une preuve. « Espace de dimension n » (L10 p.1) : dire seulement R^n |
| D11 | III | R152, R156 | définition d'une base : libre et génératrice (L7, L8, L11) ; la définition de L9 par l'unicité de l'écriture devient le théorème R156 |
| D12 | III | R159 | L9 l668 : (1, X, …, X^n) est la base canonique de K_n[X] et non de K[X] ; celle de K[X] est au R224 |
| D13 | III | R138, R141 | L9 l622 et l637 : coefficients dans K et non seulement dans R |
| D14 | III | R145, R146 | R146 : garder la preuve directe, puis la justification par R145 |
| D15 | III, V | R114, R205 | la version pour les parties va au V.B ; au III, seulement les familles |
| D19 | III | R231, R239, R240, R241 | ne pas utiliser la dimension : seulement les résultats du chapitre Systèmes linéaires et calcul matriciel (un système homogène ayant plus d'inconnues que d'équations a une solution non nulle ; A inversible : AX=B a une unique solution) ; pas de déterminant (L10 l1727) |
| D20 | III | R225, R226, R227, R228, R231, R232, R233, R238, R239, R241 | L10 écrit les vecteurs de R^n en colonnes : les écrire en n-uplets, comme le reste de la partie III ; leurs composantes sont les colonnes de la matrice |
| D21 | III | R243, R244, R245 | méthodes de L5 : retirer toute phrase sur la dimension et les renvois aux théorèmes 18.x ; renvoyer à R156 pour l'écriture unique |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ev-dim-finie-4-p11-1.jpg | deux vecteurs u et v non colinéaires dans un plan, famille libre | R142 |
| ev-dim-finie-4-p11-2.jpg | deux vecteurs u et v sur une même droite, famille liée | R142 |
| ev-dim-finie-4-p11-3.jpg | u et v dans un plan, w hors du plan, famille (u, v, w) libre | R142 |
| ev-dim-finie-4-p11-4.jpg | u, v et w dans un même plan, famille (u, v, w) liée et (u, v) libre | R142 |
| ev-dim-finie-appli-3-p51-1.jpg | v = λ_1 v_1 + λ_2 v_2 décomposé par un parallélogramme sur deux vecteurs non colinéaires du plan | R236 |
| ev-dim-finie-appli-3-p52-2.jpg | même vecteur v de R^2 décomposé dans la base canonique (e_1, e_2) et dans la base (v_1, v_2) | R238 |
| ev-dim-finie-appli-3-p52-3.jpg | les trois vecteurs e_1, e_2, e_3 de la base canonique de R^3 | R238 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L7:l19-1211 | K est R ou C |
| L7:l104-1211 | E est un K-espace vectoriel |
| L7:l638-960 | toutes les familles de vecteurs sont finies |
| L8:l1-311 | K est R ou C |
| L9:l78-688 | K est R ou C |
| L11:l24-1513 | K est R ou C |
| L11:l77-1513 | E est un K-espace vectoriel |
| L11:l670-717 | n est un entier supérieur ou égal à 1, familles et parties finies |
| L11:l809-984 | toutes les familles de vecteurs sont finies |
| L10:l1256-1759 | K est un corps quelconque dans la source ; ici K est R ou C ; E est un K-espace vectoriel ; familles finies |
| L5:l1-160 | K est R ou C ; E est un K-espace vectoriel ; familles finies |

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

## Erreurs des sources déjà repérées

ERREUR | R143 | - | L7 p.17, L11 p.19 | pour une famille de plus de trois vecteurs | pour une famille de trois vecteurs ou plus | l'exemple qui suit a trois vecteurs

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R105 | Famille génératrice | définition | L7:l640-648,L8:l98-106,L9:l471-479,L11:l660-668,L10:l1490-1501,L5:l12-18 | III.A.1 | mixte |
| R106 | Traduction avec l'existence de coefficients | propriété | L7:l650-656,L8:l98-106,L8:l116,L11:l670-684,L10:l1490-1501,L5:l12-18 | III.A.1 | mixte |
| R107 | L'ordre des vecteurs est sans effet | remarque | L7:l658,L11:l686 | III.A.1 | mixte |
| R108 | Les vecteurs de la famille doivent appartenir à l'espace | mise en garde | L7:l680,L11:l713 | III.A.1 | mixte |
| R109 | ((1,0),(0,1)) n'engendre pas la droite x=y | exemple | L7:l682,L11:l715 | III.A.1 | mixte |
| R110 | Famille génératrice (e_1,…,e_n) de K^n | exemple | L7:l663-669,L11:l688-696,L10:l1505-1513 | III.A.2 | mixte |
| R111 | (1,i) engendre le R-espace vectoriel C | exemple | L7:l671,L11:l698 | III.A.2 | mixte |
| R112 | (1,X,…,X^n) engendre K_n[X] | exemple | L7:l672-676,L11:l700-704,L10:l1542-1544 | III.A.2 | mixte |
| R113 | Les matrices élémentaires engendrent l'espace des matrices | exemple | L7:l678,L11:l706-708 | III.A.2 | mixte |
| R114 | Sur-famille d'une famille génératrice | proposition + preuve | L7:l686-691,L8:l130,L11:l751-757,L11:l760-764 | III.A.3 | mixte |
| R115 | (1,i,1+i) engendre C | exemple | L7:l697,L11:l772 | III.A.3 | mixte |
| R116 | Sur-famille génératrice de K_2[X] | exemple | L7:l699,L11:l770 | III.A.3 | mixte |
| R117 | Comparaison à une famille génératrice connue | proposition + preuve | L7:l704-706,L7:l708-710,L7:l1158-1162,L11:l776-782,L11:l1412-1416,L10:l1550-1554 | III.A.3 | mixte |
| R118 | Famille génératrice de R^3 par sommes deux à deux | exemple | L7:l712-724,L11:l784-796 | III.A.3 | mixte |
| R119 | (1,j) engendre le R-espace vectoriel C | exemple | L7:l726,L11:l798-802 | III.A.3 | mixte |
| R120 | Opérations qui conservent une famille génératrice | théorème | L9:l115-123,L9:l484-494,L9:l496,L10:l1558-1562 | III.A.3 | à compléter : preuve par la comparaison à une famille génératrice |
| R121 | Famille libre, famille liée | définition | L7:l732-750,L8:l108-114,L8:l116,L9:l558-564,L9:l596-602,L11:l806-821,L10:l1274-1286,l1288,L5:l20-24 | III.B.1 | mixte |
| R122 | Vecteurs indépendants ou dépendants, relation de dépendance linéaire | définition | L7:l752,L9:l608-614,L11:l823,L10:l1288 | III.B.1 | mixte |
| R123 | Famille liée : scalaires non tous nuls | propriété | L7:l755-757,L9:l596-602,L11:l806-821,L10:l1274-1286,l1288 | III.B.1 | mixte |
| R124 | La famille vide est libre | remarque | L7:l759,L11:l825-827 | III.B.1 | mixte |
| R125 | Permuter les vecteurs ne change pas la liberté | remarque | L7:l761,L11:l829 | III.B.1 | mixte |
| R126 | Montrer qu'une famille est libre | méthode | L9:l566-568,L11:l870,L5:l66-82 | III.B.1 | mixte |
| R127 | (e_1,…,e_n) est libre dans K^n | exemple | L7:l765,L7:l767-773,L11:l831,L11:l833-839 | III.B.2 | mixte |
| R128 | (1,i) est libre dans le R-espace vectoriel C | exemple | L7:l775,L11:l841 | III.B.2 | mixte |
| R129 | (1,i) est liée dans le C-espace vectoriel C | exemple | L7:l777,L11:l843 | III.B.2 | mixte |
| R130 | (1,j) est libre dans le R-espace vectoriel C | exemple | L7:l779,L11:l845 | III.B.2 | mixte |
| R131 | Trois vecteurs liés de K^3 | exemple | L7:l781,L11:l847 | III.B.2 | mixte |
| R132 | (1,X,…,X^n) est libre dans K_n[X] | exemple | L7:l783,L11:l849 | III.B.2 | mixte |
| R133 | Les matrices élémentaires forment une famille libre | exemple | L7:l785-789,L11:l852-856 | III.B.2 | mixte |
| R134 | Famille d'un seul vecteur | propriété + preuve | L7:l795-801,L8:l122,L9:l616-620,L11:l872-878,L10:l1382,L5:l54-64 | III.B.3 | mixte |
| R135 | Vecteurs colinéaires | définition | L7:l804-812,L11:l880-884 | III.B.3 | mixte |
| R136 | Colinéaires ne se traduit pas seulement par x=λy | mise en garde | L7:l814,L11:l886 | III.B.3 | mixte |
| R137 | Colinéarité quand y est non nul | remarque | L7:l816,L11:l888 | III.B.3 | mixte |
| R138 | Famille liée de deux vecteurs | proposition + preuve | L7:l818-822,L7:l1164-1174,L8:l124,L9:l622,L11:l890-894,L11:l1418-1430,L10:l1384-1388,L10:l1390-1394,L5:l54-64 | III.B.3 | mixte |
| R139 | Vecteurs de R^3 colinéaires ou non | exemple | L7:l824-830,L11:l896-902 | III.B.3 | mixte |
| R140 | Famille liée si et seulement si un vecteur est combinaison des autres | théorème | L9:l604-606,L10:l1398-1400,L10:l1402-1435 | III.B.3 | à compléter : preuve dans les deux sens |
| R141 | Famille liée de trois vecteurs | propriété | L9:l637 | III.B.3 | à compléter : cas particulier de R140 |
| R142 | Vecteurs du plan non colinéaires, vecteurs de l'espace non coplanaires | remarque | L9:l625,L9:l627-635,L9:l639,L9:l641-648,L10:l1437-1441,L10:l1443,L10:l1445 | III.B.3 | garder L9 |
| R143 | Deux à deux non colinéaires ne suffit pas pour être libre | mise en garde | L7:l834,L11:l907 | III.B.3 | mixte |
| R144 | (1,0), (0,1), (1,1) dans R^2 | exemple | L7:l836,L11:l909 | III.B.3 | mixte |
| R145 | Sous-famille d'une famille libre, sur-famille d'une famille liée | proposition + preuve | L7:l838-848,L7:l850-854,L7:l1176-1188,L8:l126-128,L9:l171,L9:l570-578,L11:l913-929,L11:l1432-1444 | III.B.4 | mixte |
| R146 | Une famille contenant le vecteur nul est liée | propriété + preuve | L7:l793,L7:l856-858,L8:l118-120,L9:l650-655,L11:l862,L11:l931-933 | III.B.4 | mixte |
| R147 | Une famille contenant deux vecteurs colinéaires est liée | remarque | L7:l860,L11:l935 | III.B.4 | mixte |
| R148 | Ajout d'un vecteur à une famille libre | proposition + preuve | L7:l865-869,L7:l871,L7:l1191-1211,L8:l132,L11:l937-951,L11:l1447-1471 | III.B.4 | mixte |
| R149 | Famille de polynômes de degrés deux à deux distincts | corollaire + preuve | L7:l873-877,L7:l879-887,L9:l173,L9:l590-594,L11:l953-957,L11:l959-969 | III.B.4 | mixte |
| R150 | Unicité de la décomposition sur une famille libre | théorème + preuve | L7:l889-895,L7:l897,L9:l580-582,L11:l974-982,L11:l984 | III.B.4 | mixte |
| R151 | Identifier les coefficients sur une famille libre | méthode | L9:l584-588,L5:l105-123 | III.B.4 | garder L9 |
| R152 | Base d'un espace vectoriel | définition | L7:l901-913,L8:l134-138,L11:l1049-1061,L10:l1609-1611,L5:l26 | III.C.1 | mixte |
| R153 | La famille vide est une base de {0} | remarque | L7:l915,L11:l1063 | III.C.1 | mixte |
| R154 | Décomposition d'un vecteur dans une base | théorème + preuve | L7:l918-922,L7:l924,L11:l1066-1070,L11:l1072,L10:l1613-1619,L10:l1636-1646 | III.C.1 | mixte |
| R155 | Coordonnées d'un vecteur dans une base | définition | L7:l926-936,L8:l146,L9:l657-665,L11:l1074-1084,L10:l1623,L5:l28,L5:l105-123 | III.C.1 | mixte |
| R156 | Base si et seulement si tout vecteur s'écrit de façon unique | théorème | L8:l140-144,L9:l179,L9:l657-665,L9:l672-678,L9:l680-682,L5:l2-6 | III.C.1 | à compléter : preuve du sens réciproque (liberté par l'unicité de l'écriture de 0) |
| R157 | Une famille libre est une base du sous-espace qu'elle engendre | corollaire | L9:l181,L9:l684-688 | III.C.1 | à compléter : une phrase de justification |
| R158 | Base canonique de K^n | exemple | L7:l938-952,L9:l667-670,L11:l1086-1100,L10:l1731-1739 | III.C.2 | mixte |
| R159 | Base canonique de K_n[X] | exemple | L7:l954,L9:l667-670,L11:l1102,L10:l1755-1757 | III.C.2 | mixte |
| R160 | Base canonique de l'espace des matrices | exemple | L7:l956,L9:l667-670,L11:l1104 | III.C.2 | mixte |
| R161 | Base (1,i) du R-espace vectoriel C | exemple | L7:l958,L11:l1106 | III.C.2 | mixte |
| R162 | Base de K_n[X] formée de polynômes de degrés 0, 1, …, n | propriété | L9:l52 | III.C.2 | à compléter : énoncé exact et preuve par récurrence sur n, sans la dimension |
| R163 | Base des polynômes de Lagrange | exemple | L11:l1108-1127 | III.C.2 | garder L11 |
| R225 | Dans R^n, une famille est libre ou liée selon un système linéaire homogène | remarque | L10:l1293 | III.B.2 | garder L10 ; renvoyer à la méthode R126 |
| R226 | Trois vecteurs liés de R^3 par la réduction de Gauss | exemple | L10:l1295-1339 | III.B.2 | garder L10 |
| R227 | Trois vecteurs libres de R^3 par un système | exemple | L10:l1341-1349 | III.B.2 | à compléter : résolution du système (λ_1 = -λ_3, puis λ_2 = 0, puis λ_3 = 0) |
| R228 | Trois vecteurs liés de R^4 | exemple | L10:l1351-1357 | III.B.2 | garder L10 |
| R229 | Trois polynômes liés de R[X] | exemple | L10:l1362-1368 | III.B.2 | garder L10 |
| R230 | Famille (cos, sin) libre, famille (cos^2, sin^2, 1) liée | exemple | L10:l1370-1378 | III.B.2 | garder L10 |
| R231 | Une famille de plus de n vecteurs de R^n est liée | proposition + preuve | L10:l1447-1449,L10:l1451-1469 | III.B.4 | garder L10 ; preuve par les systèmes, voir D19 |
| R232 | Deux vecteurs qui n'engendrent pas R^3 | exemple | L10:l1515-1523 | III.A.2 | garder L10 |
| R233 | Deux familles génératrices différentes de R^2 | exemple | L10:l1526-1540 | III.A.2 | garder L10 |
| R234 | K[X] n'a pas de famille génératrice finie | propriété + preuve | L10:l1544 | III.A.2 | à compléter : preuve par le degré maximal des polynômes de la famille |
| R235 | Retirer un vecteur combinaison linéaire des autres, preuve par substitution | preuve | L10:l1564-1588 | III.A.3 | autre preuve de R120 (point 4 seulement) |
| R236 | La notion de base généralise celle de repère | remarque | L10:l1603,L10:l1605 | III.C.1 | garder L10 |
| R237 | Une base est ordonnée : permuter ses vecteurs permute les coordonnées | remarque | L10:l1625 | III.C.1 | garder L10 |
| R238 | Base canonique et autre base de R^2, base canonique de R^3 | exemple | L10:l1652-1656,l1662,L10:l1658,L10:l1660 | III.C.2 | à compléter : ((3,1),(1,2)) est une base, par le système, λ_1 = (2x-y)/5 et λ_2 = (3y-x)/5 |
| R239 | Trois vecteurs de R^3 forment une base : système et matrice inversible | exemple | L10:l1664-1729 | III.C.2 | à compléter : inversibilité de la matrice par le pivot, voir D19 |
| R240 | Montrer que n vecteurs de R^n forment une base par une matrice inversible | méthode | L10:l1741-1743 | III.C.2 | à compléter : justification par les systèmes AX=B et AX=0, voir D19 |
| R241 | Base de R^n formée des vecteurs (1,2,…,k,0,…,0) | exemple | L10:l1745-1751 | III.C.2 | à compléter : matrice triangulaire à coefficients diagonaux 1, 2, …, n non nuls, donc inversible |
| R242 | Base (1, 1+X, …, 1+X+…+X^n) de R_n[X] | exemple | L10:l1759 | III.C.2 | à compléter : justification par les degrés échelonnés R162 |
| R243 | Montrer qu'une famille est génératrice | méthode | L5:l86-100 | III.A.1 | garder L5 ; sans la remarque sur la dimension |
| R244 | Montrer qu'une famille est une base | méthode | L5:l125-139 | III.C.1 | garder L5 ; seulement le cas sans dimension, retirer « dim E = p » |
| R245 | Trouver une base d'un espace vectoriel donné par des équations | méthode | L5:l151-158 | III.C.1 | à compléter : l'écriture est unique car les paramètres sont des composantes de x |

# Extraits des sources

## L5 p. 1, lignes 1-36
<!-- p. 1 -->
Théorème 18.1.— Caractérisation des bases —. Soit E un espace vectoriel,  $\mathcal{B} = (e_{1}, \ldots, e_{p})$  une famille de vecteurs de E.

$\mathcal{B}$  est un base de E si et seulement si

Pour tout  $x \in E$, il existe un p-uplet  $(x_{1}, \ldots, x_{p}) \in \mathbb{K}^{p}$, unique tel que  $x = \sum_{i=1}^{p} x_{i} \cdot e_{i}$

## Résumé de cours

### Familles libres, génératrices, bases

Définition : Soit $\mathcal{F} = (x_{1},\ldots ,x_{p})$ une famille de $p$ vecteurs d'un espace vectoriel $E$. On dit que :

- $\mathcal{F}$ est une famille génératrice de $E$ si $\operatorname{Vect}(x_1, \ldots, x_p) = E$, c'est-à-dire si :

$$
\forall x \in E, \exists (\lambda_{1}, \dots , \lambda_{p}) \in \mathbb {K}^{p}, t e l s q u e x = \lambda_{1} \cdot x_{1} + \lambda_{2} \cdot x_{2} + \dots + \lambda_{p} \cdot x_{p}
$$

- $\mathcal{F}$ est une famille libre si la seule façon d'avoir une combinaison linéaire nulle des vecteurs $x_1, x_2, \cdots, x_p$ est de prendre tous les coefficients nuls, c'est-à-dire si :

$$
\forall (\lambda_{1}, \dots , \lambda_{p}) \in \mathbb {K}^{p}, \quad \lambda_{1} \cdot x_{1} + \lambda_{2} \cdot x_{2} + \dots + \lambda_{p} \cdot x_{p} = 0_{E} \quad \Rightarrow \quad \lambda_{1} = \dots = \lambda_{p} = 0
$$

- $\mathcal{F}$ est une base de $E$ si elle est à la fois libre et génératrice.

Vocabulaire : Soit $\mathcal{B} = (e_1, \ldots, e_p)$ une base de $E$. Les scalaires $(x_1, \ldots, x_p)$ tels que $x = \sum_{i=1}^{p} x_i \cdot e_i$ s'appellent les coordonnées du vecteur $x$ dans la base $\mathcal{B}$.

### Espaces vectoriels de dimension finie

Définition : Un espace vectoriel est dit de dimension finie s'il a une famille génératrice finie.

Théorème 18.2.— Théorèmes de la base incomplète et de la base extraite —. Soit E un K-espace vectoriel de dimension finie.

- Si $\mathcal{L}$ est libre dans $E$, alors il existe une base $\mathcal{B}$ de $E$ telle que $\mathcal{L} \subset \mathcal{B}$.

## L5 p. 1, lignes 46-161
Vocabulaire : Si dim E = 1 (resp. 2) E est appelé droite vectorielle (resp. un plan vectoriel).

<!-- p. 5 -->
Méthodes

### Familles de vecteurs en dimension finie

### Familles finies de vecteurs libres, génératrices

Soit $\mathcal{F} = (u_1, \ldots, u_p)$ une famille finie de vecteurs d'un espace vectoriel $E$.

Il est facile de vérifier si $\mathcal{F}$ est libre lorsqu'elle ne contient que peu de vecteurs. Ainsi :

▶ Si $\mathcal{F}=(u_{1})$, F est libre si et seulement si $u_{1}\neq0_{E}$.

▶ Si $\mathcal{F}=(u_{1},u_{2})$, F est libre si et seulement si $u_{1}$ et $u_{2}$ ne sont pas colinéaires.

En revanche, la situation se complique dès que $p \geqslant 3$. On a alors recours à la définition.

### Méthode 18.1.— Comment montrer que F est une famille est libre

Pour

ur montrer que $\mathcal{F}$ est libre, on applique la définition à la lettre :

☐ Soit $(\lambda_{1},\ldots,\lambda_{p})\in\mathbb{K}^{p}$ un p-uplet de scalaires tels que

$$
\lambda_{1} \cdot u_{1} + \lambda_{2} \cdot u_{2} + \dots + \lambda_{p} \cdot u_{p} = 0_{E}.
$$

② On traduit cette égalité vectorielle (on obtient souvent un système linéaire homogène).

3 On montre que la seule solution est $\lambda_{1}=\cdots=\lambda_{p}=0$.

On conclut que la seule combinaison linéaire de $u_{1}, \ldots, u_{p}$ qui donne le vecteur nul de E est la combinaison linéaire triviale $0 \cdot u_{1} + \cdots + 0 \cdot u_{p} = 0_{E}$. La famille F est libre.

Remarque : si la dimension de E est connue, une condition nécessaire pour que F soit libre est que Card F soit inférieur à dim E. Ainsi, si p = Card F > dim E, alors F est forcément liée!

### Méthode 18.2.— Comment montrer que F est une famille est génératrice de E

$\mathcal{F}$ engendre $E$ lorsque tout vecteur de $E$ peut s'écrire comme combinaison linéaire des vecteurs $u_{1},\ldots ,u_{p}$. Pour le vérifier :

☐ Soit $x \in E$ arbitraire. On cherche $(\lambda_{1}, \ldots, \lambda_{p})$ des scalaires tels que

$$
\lambda_{1} \cdot u_{1} + \lambda_{2} \cdot u_{2} + \dots + \lambda_{p} \cdot u_{p} = x.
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
$$

Ainsi, un vecteur est entièrement et uniquement déterminé par ses coordonnées dans la base B et plus généralement, toute égalité vectorielle (dans E) se traduit par l'égalité des coordonnées des vecteurs sous la forme d'un système d'équations linéaires :

$$
x = y \iff \left\{ \begin{array}{c} x_{1} = y_{1} \\ \cdot \\ x_{n} = y_{n} \end{array} , \text { où } (x_{i})_{1 \leqslant i \leqslant n} \text { et } (y_{i})_{1 \leqslant i \leqslant n} \right.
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

## L7 p. 13, lignes 632-966
Soit $n \in \mathbb{N}$ et $(x_1, \ldots, x_n)$ une famille de vecteurs de $E$. Tout sous-espace vectoriel contenant les vecteurs $x_1, \ldots, x_n$ contient $\text{Vect}(x_1, \ldots, x_n)$.

Démonstration. Un sous-espace vectoriel étant stable par combinaison linéaire, tout sous-espace vectoriel $F$ contenant $x_{1},\ldots,x_{n}$ contient toute combinaison linéaire de $(x_{1},\ldots,x_{n})$ et ainsi $\operatorname{Vect}(x_{1},\ldots,x_{n})\subset F$.

Reformulation De manière informelle, on dit que $\operatorname{Vect}(x_{1},\ldots,x_{n})$ est, au sens de l'inclusion, le plus petit sous-espace vectoriel contenant $x_{1},\ldots,x_{n}$.

### III Familles finies de vecteurs

Conformément au programme, toutes les familles considérées sont finies.

### 1 Familles génératrices

### Définition 8

Soit $(x_{1},\ldots,x_{n})$ une famille finie de vecteurs de E. On dit que $(x_{1},\ldots,x_{n})$ est une famille génératrice de E si $E=\mathrm{Vect}(x_{1},\ldots,x_{n})$.

Terminologie Lorsqu'une famille est génératrice de $E$, on dit aussi qu'elle engendre l'espace vectoriel $E$.

### Remarques

- Soit $n \in \mathbb{N}^*$. D'après le paragraphe précédent, une famille $(x_1, \ldots, x_n)$ de vecteurs de $E$ est une famille génératrice de $E$ si, et seulement si :

$$
\forall x \in E \quad \exists (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {K}^{n} \quad x = \sum_{i = 1}^{n} \lambda_{i} x_{i}.
$$

- Le caractère générateur d'une famille finie de vecteurs ne dépend pas de l'ordre dans lequel sont donnés les vecteurs de cette famille.

<!-- p. 14 -->

Ex. 30. Soit $n \in \mathbb{N}^{*}$. Dans l'espace vectoriel $\mathbb{K}^{n}$, la famille $(e_{i})_{1 \leqslant i \leqslant n}$ définie par :

$$
e_{1} = (1, 0, 0, \dots , 0), \quad e_{2} = (0, 1, 0, \dots , 0), \quad \dots \quad , \quad e_{n} = (0, 0, \dots , 0, 1)
$$

est une famille génératrice de $\mathbb{K}^{n}$ puisque, pour tout vecteur $x = (x_{1},\ldots ,x_{n})\in \mathbb{K}^{n}$, on a $x = \sum_{i = 1}^{n}x_{i}e_{i}$.

Ex. 31. La famille $(1, i)$ est une famille génératrice de $\mathbb{C}$ en tant que IR-espace vectoriel.
Ex. 32. Si $n \in \mathbb{N}$, alors $(1, X, \ldots, X^n)$ est une famille génératrice de $\mathbb{IK}_n[X]$ puisque, pour tout polynôme $P$ de degré au plus $n$, il existe $(a_0, a_1, \ldots, a_n) \in \mathbb{IK}^{n+1}$ tel que :

$$
P = \sum_{k = 0}^{n} a_{k} X^{k}.
$$

Ex. 33. La famille $(E_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$ est une famille génératrice de $\mathcal{M}_{n,p}(\mathbb{IK})$ puisque toute ma-trice $A = (a_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}\in \mathcal{M}_{n,p}(\mathbb{IK})$ s'écrit $A = \sum_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}a_{i,j}E_{i,j}$.

Attention Si $F$ est un sous-espace vectoriel de $E$, et si l'on souhaite prouver qu'une famille finie $\mathcal{G}$ est génératrice de $F$, on n'oubliera pas, en plus de montrer que tout vecteur de $F$ est combinaison linéaire de la famille $\mathcal{G}$, de vérifier que tout élément de $\mathcal{G}$ appartient à $F$.

Ex. 34. L'ensemble $F = \{(x, y) \in \mathbb{K}^2 : x = y\}$ est un $\mathbb{K}$ -espace vectoriel en tant que sous-espace vectoriel de $\mathbb{K}^2$. Si l'on pose $e_1 = (1, 0)$ et $e_2 = (0, 1)$, il est clair que tout vecteur de $F$ est combinaison linéaire de la famille $(e_1, e_2)$ car tout vecteur de $\mathbb{K}^2$ l'est. Néanmoins, $(e_1, e_2)$ n'est pas une famille génératrice de $F$ car $e_1 \notin F$ (et $e_2 \notin F$ ).

### Propriétés des familles génératrices

Proposition 15
Soit G et G' deux familles finies de vecteurs de E. Si G est génératrice de E et si G est une sous-famille de G', alors G' engendre aussi E.

Démonstration. Étant donné que Vect $\mathcal{G}'$ est un sous-espace vectoriel de $E$ qui contient les vecteurs de $\mathcal{G}'$ donc ceux de $\mathcal{G}$, on déduit de la proposition 14 de la page précédente que $\operatorname{Vect} \mathcal{G} \subset \operatorname{Vect} \mathcal{G}'$. Or, par hypothèse $\operatorname{Vect} \mathcal{G} = E$ et l'on a $\operatorname{Vect} \mathcal{G}' \subset E$ donc $\operatorname{Vect} \mathcal{G}' = E$.

Ex. 35. Dans le IR-espace vectoriel $\mathbb{C}$, la famille $(1, i, 1 + i)$ est génératrice de $\mathbb{C}$ puisque la sous-famille $(1, i)$ est déjà génératrice.

Ex. 36. Comme la famille $(1, X, X^{2})$ est une famille génératrice de l'espace vectoriel $\mathbb{K}_{2}[X]$, la sur-famille $(1, X, X^{2}, X^{2} - 3X + 1)$ est aussi une famille génératrice de $\mathbb{K}_{2}[X]$.

<!-- p. 15 -->
### Proposition 16

Soit $\mathcal{G}$ une famille génératrice de $E$ et $\mathcal{F}$ une famille finie de vecteurs de $E$. Alors, la famille $\mathcal{F}$ est génératrice de $E$ si, et seulement si, tout vecteur de $\mathcal{G}$ est combinaison linéaire de $\mathcal{F}$.

-Démonstration page 768.

Principe de démonstration. Dans le sens non trivial, utiliser que tout sous-espace vectoriel contenant les vecteurs de $\mathcal{G}$ contient $\operatorname{Vect}(\mathcal{G})$.

Ex. 37. Dans $\mathbb{R}^3$, posons $e_1 = (1,0,0)$, $e_2 = (0,1,0)$, $e_3 = (0,0,1)$ puis:

$$
u_{1} = e_{2} + e_{3}, \qquad u_{2} = e_{1} + e_{3} \qquad \mathsf {e t} \qquad u_{3} = e_{1} + e_{2}.
$$

Montrons que la famille $\mathcal{F} = (u_{1}, u_{2}, u_{3})$ est génératrice de $\mathbb{R}^{3}$. La famille $\mathcal{G} = (e_{1}, e_{2}, e_{3})$ étant génératrice de $\mathbb{R}^{3}$, il suffit de montrer que chacun des vecteurs de $\mathcal{G}$ est combinaison linéaire de $\mathcal{F}$. C'est bien le cas, puisque l'on a :

$$
e_{1} = \frac {1}{2} (u_{2} + u_{3} - u_{1}), \qquad e_{2} = \frac {1}{2} (u_{1} + u_{3} - u_{2}) \qquad \mathsf {e t} \qquad e_{3} = \frac {1}{2} (u_{1} + u_{2} - u_{3}).
$$

Ex. 38. Si $j = e^{2i\pi / 3}$, alors $\mathcal{F} = (1, j)$ engendre le IR-espace vectoriel $\mathbb{C}$, puisque les éléments de la famille génératrice $(1, i)$ sont combinaisons linéaires des vecteurs de $\mathcal{F}$ (c'est évident pour 1 et l'on a $i = \frac{2}{\sqrt{3}} \cdot j + \frac{1}{\sqrt{3}} \cdot 1$ ).

### 2 Familles libres

Par définition, si G est une famille finie de vecteurs de E, tout vecteur de $\operatorname{Vect}(\mathcal{G})$ s'écrit comme une combinaison linéaire des éléments de G. Dans cette partie nous allons étudier dans quelle mesure la famille des coefficients intervenant dans une telle décomposition est unique.

Définition 9

Soit $n \in \mathbb{N}$ et $(x_1, \ldots, x_n)$ une famille de vecteurs de $E$.

Exo 21.7

- On dit que la famille $(x_{1},\ldots ,x_{n})$ est libre si:

Exo 21.8

$$
\forall (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {K}^{n} \quad \sum_{i = 1}^{n} \lambda_{i} x_{i} = 0 \Longrightarrow \bigl (\forall i \in [ [ 1, n ] ] \quad \lambda_{i} = 0 \bigr).
$$

Exo 21.9

- Dans le cas contraire, on dit que la famille $(x_{1},\ldots ,x_{n})$ est liée.

Terminologie Si la famille $(x_{1},\ldots,x_{n})$ est libre, on dit que les vecteurs $x_{1},\ldots,x_{n}$ sont linéairement indépendants. Si $(x_{1},\ldots,x_{n})$ est liée, on dit qu'ils sont linéairement dépendants.

<!-- p. 16 -->
### Remarques

- La famille $(x_{1},\ldots ,x_{n})$ est liée si, et seulement s'il existe une famille $(\lambda_1,\dots ,\lambda_n)$ de scalaires non tous nuls vérifiant $\sum_{i = 1}^{n}\lambda_{i}x_{i} = 0$.

- Dans le cas où $n = 0$, la condition de liberté est vérifiée : la famille vide est libre.

- Si $(x_{1},\ldots ,x_{n})$ est une famille libre (respectivement liée) de $E$, alors il en est de même pour tout $n$ -uplet obtenu en permutant les vecteurs.

Ex. 39. Dans $\mathbb{K}^3$, montrons que les vecteurs $e_1 = (1,0,0)$, $e_2 = (0,1,0)$ et $e_3 = (0,0,1)$ forment une famille libre. Soit $(\lambda_1,\lambda_2,\lambda_3)\in \mathbb{K}^3$ tel que $\lambda_1e_1 + \lambda_2e_2 + \lambda_3e_3 = 0$. On a alors $(\lambda_1,\lambda_2,\lambda_3) = (0,0,0)$ donc $\lambda_1 = \lambda_2 = \lambda_3 = 0$.

Ex. 40. Plus généralement, dans $\mathbb{K}^{n}$, où $n$ est un entier naturel non nul, les vecteurs :

$$
e_{1} = (1, 0, 0, \dots , 0), e_{2} = (0, 1, 0, \dots , 0), \dots , e_{n} = (0, 0, \dots , 0, 1)
$$

forment une famille libre.

Ex. 41. Dans le IR-espace vectoriel C, la famille $(1, i)$ est libre, puisque, pour tout $(a, b) \in \mathbb{R}^{2}$, on a $a + ib = 0 \Longrightarrow a = b = 0$.

Ex. 42. En revanche, dans le $\mathbb{C}$ -espace vectoriel $\mathbb{C}$, la famille $(1, i)$ est liée, puisque l'on a la relation $i \cdot 1 + (-1) \cdot i = 0$.

Ex. 43. Dans le IR-espace vectoriel C, la famille $(1,j)$ est libre. En effet, si $(a,b)\in\mathbb{R}^{2}$ vérifie $a+bj=0$, alors l'égalité des parties imaginaires donne $b\operatorname{Im}j=0$ et donc b=0; il est alors immédiat que a=0.

Ex. 44. Dans $\mathbb{K}^3$, les vecteurs $x_1 = (-1,1,0)$, $x_2 = (0,-1,1)$ et $x_3 = (1,0,-1)$ sont linéairement dépendants puisque l'on a $x_1 + x_2 + x_3 = 0$.

Ex. 45. Pour tout $n \in \mathbb{N}$, la famille $(1, X, \ldots, X^n)$ est une famille libre de $\mathbb{K}_n[X]$ puisque si $\lambda_0, \ldots, \lambda_n$ sont des scalaires vérifiant $\sum_{p=0}^{n} \lambda_p X^p = 0$, alors ils sont tous nuls.

Ex. 46. La famille $(E_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$ est une famille libre de $\mathcal{M}_{n,p}(\mathbb{IK})$, puisque, étant donné une famille de scalaires $(\lambda_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$, l'égalité $\sum_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}\lambda_{i,j}E_{i,j}=0$ implique immédiatement:

$$
\forall (i, j) \in [ [ 1, n ] ] \times [ [ 1, p ] ] \quad \lambda_{i, j} = 0.
$$

Remarque Toute famille $(x_{1},\ldots,x_{n})$ contenant le vecteur nul est liée : en effet, si $x_{j}=0$, alors, en posant $\lambda_{j}=1$ et $\lambda_{i}=0$ pour $i\neq j$, on a $\sum_{i=1}^{n}\lambda_{i}x_{i}=0$.

### Cas particulier des familles à un vecteur

Une famille $(x)$ à un vecteur est libre si, et seulement si, $x \neq 0$. En effet :

- si $x = 0$, alors $1 \cdot x = 0$ et, comme $1 \neq 0$, la famille $(x)$ est liée;

- si $x \neq 0$, alors, pour $\lambda \in \mathbb{K}$, on a $\lambda x = 0 \Longrightarrow \lambda = 0$ (cf. page 749), et (x) est donc une famille libre.

<!-- p. 17 -->
### Cas particulier des familles à deux vecteurs

Définition 10

Deux vecteurs $x \in E$ et $y \in E$ sont dits proportionnels, ou colinéaires, si :

$$
\exists \lambda \in \mathbb {K} \quad x = \lambda y \quad \text { ou } \quad y = \lambda x.
$$

Attention Pour traduire que deux vecteurs $x$ et $y$ sont colinéaires, on ne peut pas, a priori, simplement écrire $x = \lambda y$, avec $\lambda \in \mathbb{K}$. En effet, si $y$ est nul et que $x$ ne l'est pas, alors $x$ et $y$ sont colinéaires puisque $y = 0 \cdot x$, mais il est clair que l'on ne peut pas trouver de scalaire $\lambda$ tel que $x = \lambda y$.

Remarque En revanche, si $y$ est non nul, la colinéarité de $x$ et $y$ peut effectivement se traduire par l'existence de $\lambda\in\mathbb{K}$ tel que $x=\lambda y$. En effet, si l'on a $y=\mu x$ avec $\mu\in\mathbb{K}$, alors la non-nullité de $y$ implique que $\mu$ est non nul, ce qui permet d'écrire $x=\frac{1}{\mu}y$.

Proposition 17

Une famille de deux vecteurs $(x,y)$ est liée si, et seulement si, les vecteurs x et y sont colinéaires.

Démonstration page 768

Ex. 47. Dans $\mathbb{R}^3$, on considère $u = (1, -1, 3)$, $v = (2, -2, 6)$ et $w = (1, 1, 1)$.

- Il est évident que l'on a $v = 2u$. La famille $(u, v)$ est donc liée.

- En revanche, les vecteurs $u$ et $w$ ne sont pas colinéaires donc la famille $(u, w)$ est libre.

Attention Pour une famille de plus de trois vecteurs, le fait que les vecteurs soient deux à deux non colinéaires n'implique pas que la famille soit libre.

Ex. 48. Les vecteurs $u = (1,0)$, $v = (0,1)$ et $w = (1,1)$ de $\mathbb{R}^2$ sont deux à deux non colinéaires mais la famille $(u,v,w)$ est liée puisque $u + v - w = 0$.

### Propriétés des familles libres

Proposition 18

Exo 21.10

- Toute sous-famille d'une famille libre est libre.

- Toute sur-famille finie d'une famille liée est liée.

Démonstration page 768

### Principe de démonstration.

- Montrer que si $(x_{1},\ldots ,x_{n})$ est libre et $p\leqslant n$, alors $(x_{1},\ldots ,x_{p})$ est libre.

- Le second point découle du premier.

### Remarques

- On retrouve qu'une famille est liée dès qu'elle contient le vecteur nul, puisque la famille réduite au vecteur nul est liée.

- Une famille contenant deux vecteurs colinéaires (en particulier, deux vecteurs égaux) est liée puisque deux vecteurs colinéaires forment une famille liée.

<!-- p. 18 -->
### Chapitre 21. Espaces vectoriels

Proposition 19

Soit $n \in \mathbb{N}$, $(x_1, \ldots, x_n)$ une famille libre d'éléments de $E$ et $x$ un vecteur de $E$. Alors la famille $(x_1, \ldots, x_n, x)$ est liée si, et seulement si, $x \in \text{Vect}(x_1, \ldots, x_n)$, c'est-à-dire si, et seulement si, $x$ est combinaison linéaire de $x_1, \ldots, x_n$.

Démonstration page 769

Principe de démonstration. Si $\alpha x + \sum_{i=1}^{n} \lambda_i x_i = 0$ avec $\alpha$ non nul, alors $x = -\frac{1}{\alpha} \sum_{i=1}^{n} \lambda_i x_i$.

Corollaire 20

Une famille finie de polynômes non nuls (à coefficients dans $\mathbb{K}$) de degrés deux à deux distincts est libre.

Terminologie Une telle famille est dite échelonnée en degré.

Démonstration. Quitte à modifier l'ordre des vecteurs, on peut supposer qu'une telle famille s'écrit $(P_0, P_1, \ldots, P_n)$ avec:

$0 \leqslant \deg P_0 < \deg P_1 < \cdots < \deg P_n$.

On montre alors par récurrence que, pour tout $k \in [0, n]$, la famille $(P_0, \ldots, P_k)$ est libre.

- Comme $P_0 \neq 0$, la famille $(P_0)$ est libre.

- Soit $k \in [1, n]$ tel que $(P_0, \ldots, P_{k-1})$ soit libre. Une considération élémentaire de degré prouve que $P_k \notin \text{Vect}(P_0, \ldots, P_{k-1})$. On déduit alors de la proposition précédente que la famille $(P_0, P_1, \ldots, P_k)$ est libre, ce qui achève la récurrence.

Théorème 21 (Unicité de la décomposition)

Soit $n \in \mathbb{N}^*$ et $(x_1, \ldots, x_n)$ une famille libre d'éléments de $E$.

Pour tout $(\lambda_i)_{i \in [1, n]} \in \mathbb{K}^n$ et tout $(\mu_i)_{i \in [1, n]} \in \mathbb{K}^n$, on a :

$\left( \sum_{i=1}^{n} \lambda_i x_i = \sum_{i=1}^{n} \mu_i x_i \right) \Longrightarrow (\forall i \in [1, n] \quad \lambda_i = \mu_i)$.

Démonstration. Si $\left( \sum_{i=1}^{n} \lambda_i x_i = \sum_{i=1}^{n} \mu_i x_i \right)$ alors $\sum_{i=1}^{n} (\lambda_i - \mu_i) x_i = 0$, ce qui, par liberté de la famille $(x_1, \ldots, x_n)$, implique $\forall i \in [1, n] \quad \lambda_i = \mu_i$.

3 Bases

Définition

Soit $B = (e_1, \ldots, e_n)$ une famille finie de vecteurs de $E$. Nous avons vu que :

- tout vecteur du sous-espace vectoriel $\text{Vect}(B)$ s'écrit sous la forme d'une combinaison linéaire des $e_i$;

- si la famille $B$ est libre, alors cette décomposition est unique.

Nous allons relier ces deux propriétés grâce à la notion de base.

Définition 11

Une base de $E$ est une famille libre et génératrice de $E$.

Remarque La famille vide est une base de $\{0\}$, puisqu'elle est libre et que le sous-espace vectoriel qu'elle engendre est $\{0\}$.

<!-- p. 19 -->
### Décomposition dans une base

Théorème 22 (Décomposition d'un vecteur dans une base) Soit $n \in \mathbb{N}^*$ et $(e_1, \ldots, e_n)$ une base de $E$. Alors, pour tout $x \in E$, il existe un unique $n$-uplet $(\lambda_1, \ldots, \lambda_n) \in \mathbb{K}^n$ tel que $x = \sum_{i=1}^{n} \lambda_i e_i$.

Démonstration. L'existence de la décomposition provient de ce que la famille $(e_{1},\ldots,e_{n})$ engendre E. L'unicité est conséquence du fait que cette famille est libre.

### Définition 12

Avec les notations précédentes :

- la famille $(\lambda_i)_{1 \leqslant i \leqslant n}$ est appelée famille des coordonnées (ou composantes) de $x$ dans la base $(e_1, \ldots, e_n)$;

- pour tout $i \in [1, n]$, le scalaire $\lambda_i$ est appelé la $i$-ème coordonnée (ou composante) de $x$ dans la base $(e_1, \ldots, e_n)$.

Terminologie Lorsque, pour $x \in E$, on écrit l'égalité $x = \sum_{i=1}^{n} \lambda_i e_i$, on dit aussi que l'on décompose le vecteur x dans la base $(e_1, \ldots, e_n)$.

Ex. 49. La famille $\mathcal{B}=(e_{1},\ldots,e_{n})$ définie par :

$$
e_{1} = (1, 0, 0, \dots , 0), e_{2} = (0, 1, 0, \dots , 0), \dots , e_{n} = (0, 0, \dots , 0, 1)
$$

est une base de $\mathbb{K}^{n}$ appelée base canonique de $\mathbb{K}^{n}$. L'égalité :

$$
(x_{1}, \ldots , x_{n}) = \sum_{i = 1}^{n} x_{i} e_{i}
$$

montre que les coordonnées du vecteur $x = (x_{1}, \ldots, x_{n})$ dans cette base canonique B sont les coefficients du n-uplet $(x_{1}, \ldots, x_{n})$.

Ex. 50. La famille $(1, X, \ldots, X^{n})$ est une base de $\mathbb{IK}_{n}[X]$ appelée base canonique de $\mathbb{IK}_{n}[X]$. Ici aussi, les coordonnées dans cette base d'un polynôme de $\mathbb{IK}_{n}[X]$ sont les coefficients de ce polynôme.

Ex. 51. La famille des matrices élémentaires $(E_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$ est une base de $\mathcal{M}_{n,p}(\mathbb{IK})$, appelée base canonique de $\mathcal{M}_{n,p}(\mathbb{IK})$.

Ex. 52. La famille $(1, i)$ est une base du IR-espace vectoriel C, puisqu'elle est libre et qu'elle est génératrice de C comme on l'a vu précédemment. Les coordonnées d'un nombre complexe dans la base $(1, i)$ sont ses parties réelle et imaginaire.

<!-- p. 20 -->
### Démonstrations

Proposition 1 Soit $x \in E$ et $\lambda \in K$.

## L7 p. 22, lignes 1150-1211
et $(\mu_{1},\ldots,\mu_{n})\in\mathbb{K}^{n}$ tels que $x=\sum_{k=1}^{n}\lambda_{k}x_{k}$ et $y=\sum_{k=1}^{n}\mu_{k}x_{k}$ et ainsi :

$$
\lambda x + y = \lambda \sum_{k = 1}^{n} \lambda_{k} x_{k} + \sum_{k = 1}^{n} \mu_{k} x_{k} = \sum_{k = 1}^{n} (\lambda \lambda_{k} + \mu_{k}) x_{k}
$$

donc $\lambda x + y$ appartient à $\operatorname{Vect}(x_1, \ldots, x_n)$.

### Proposition 16

- Supposons la famille $\mathcal{F}$ génératrice de $E$. Tout vecteur de $E$ est alors combinaison linéaire de $\mathcal{F}$, et a fortiori tout vecteur de $\mathcal{G}$.

- Réciproquement, supposons que tout vecteur de $\mathcal{G}$ est combinaison linéaire de $\mathcal{F}$. Ainsi tout vecteur de $\mathcal{G}$ appartient au sous-espace vectoriel $\operatorname{Vect}(\mathcal{F})$ donc $\operatorname{Vect}(\mathcal{G}) \subset \operatorname{Vect}(\mathcal{F})$ d'après la proposition 14 de la page 759. Comme on a $\operatorname{Vect}(\mathcal{G}) = E$, on en déduit $E \subset \operatorname{Vect}(\mathcal{F})$ et ainsi $E = \operatorname{Vect}(\mathcal{F})$.

Proposition 17 Supposons d'abord les vecteurs x et y colinéaires.

- Si y = 0 alors la famille $(x, y)$ est liée.

- Sinon, d'après la remarque précédente, il existe $\lambda \in \mathbb{K}$ tel que $x = \lambda y$ et l'on a $1x - \lambda y = 0$ donc la famille $(x, y)$ est liée.

Réciproquement, si la famille $(x,y)$ est liée, alors il existe deux scalaires $\alpha$ et $\beta$, non tous deux nuls, tels que $\alpha x + \beta y = 0$. Les vecteurs x et y sont colinéaires, car :

- si $\alpha \neq 0$, alors on a $x = (-\beta/\alpha)y$ ;

- sinon, on a $\beta \neq 0$ et alors $y = (-\alpha/\beta)x$.

### Proposition 18

L'énoncé est trivial dans le cas de la famille vide.

Soit $n \in \mathbb{N}^*$ et $(x_1, \ldots, x_n)$ une famille libre d'éléments de $E$. On se donne alors une sous-famille de $(x_1, \ldots, x_n)$. S'il s'agit de la famille vide alors elle est libre. Sinon, puisque la liberté d'un $n$ -uplet ne dépend pas de l'ordre de ses éléments, on peut supposer que la sous-famille qui nous intéresse est $(x_1, \ldots, x_p)$ avec $p \in [[1, n]]$.

Soit $(\lambda_{1},\ldots,\lambda_{p})\in\mathbb{K}^{p}$ une famille telle que $\sum_{i=1}^{p}\lambda_{i}x_{i}=0$.

Pour tout $i \in [[p + 1, n]]$, posons $\lambda_i = 0$. On obtient alors $\sum_{i=1}^{n} \lambda_i x_i = 0$.

Puisque $(x_{1},\ldots,x_{n})$ est libre, on en déduit que, pour tout $i\in[1,n]$, et en particulier pour tout $i\in[1,p]$, on a $\lambda_{i}=0$. Par suite, $(x_{1},\ldots,x_{p})$ est libre.

- Le second point est la contraposée du premier.

<!-- p. 23 -->
### Proposition 19

- Supposons que $x$ soit combinaison linéaire des vecteurs $x_1, \ldots, x_n$. Il existe alors des scalaires $\lambda_1, \ldots, \lambda_n$ tels que $x = \sum_{i=1}^{n} \lambda_i x_i$. On a alors $1x + \sum_{i=1}^{n} (-\lambda_i)x_i = 0$ ; par suite, la famille $(x_1, \ldots, x_n, x)$ est liée.

- Supposons la famille $(x_{1},\ldots ,x_{n},x)$ liée.

Alors il existe des scalaires $\alpha, \lambda_{1}, \ldots, \lambda_{n}$ non tous nuls tels que :

$$
\alpha x + \sum_{i = 1}^{n} \lambda_{i} x_{i} = 0.
$$

\* Si $\alpha = 0$, alors on a $\sum_{i=1}^{n} \lambda_i x_i = 0$ avec les $\lambda_i$ non tous nuls, ce qui est impossible puisque la famille $(x_1, \ldots, x_n)$ est libre.

\* Par suite, α est non nul et l'on peut alors écrire :

$$
x = -\sum_{i = 1}^{n} \frac {\lambda_{i}}{\alpha} x_{i},
$$

ce qui prouve $x \in \text{Vect}(x_{1}, \ldots, x_{n})$.

## L8 p. 2, lignes 90-154
Proposition 17.7.— Caractérisation des sous-espaces supplémentaires —. Soit F et G, deux sous-espaces vectoriels dans un espace vectoriel E.

$F\oplus G = E$ ssi pour tout $v\in E$ ,il existe $(x,y)\in E^{2}$ ,unique tel que $\begin{array}{ll}\bullet & v = x + y\\ \bullet & x\in F\\ \bullet & y\in G \end{array}$

<!-- p. 3 -->
### Familles finies de vecteurs de E

### Familles libres et génératrices de E

Définition : Soit E un espace vectoriel, $\mathcal{F} = (x_{1},\ldots ,x_{p})$ une famille de vecteurs de $E$. On dit que :

- $\mathcal{F}$ est une famille génératrice de $E$ si $\operatorname{Vect}(x_1, \ldots, x_p) = E$, c'est-à-dire si :

$$
\forall x \in E, \exists (\lambda_{1}, \dots , \lambda_{p}) \in \mathbb {K}^{p}, t e l q u e x = \lambda_{1} \cdot x_{1} + \lambda_{2} \cdot x_{2} + \dots + \lambda_{p} \cdot x_{p}
$$

- F est une famille libre si :

$$
\forall (\lambda_{1}, \dots , \lambda_{p}) \in \mathbb {K}^{p}, \quad \lambda_{1} \cdot x_{1} + \lambda_{2} \cdot x_{2} + \dots + \lambda_{p} \cdot x_{p} = 0_{E} \quad \Rightarrow \quad \lambda_{1} = \dots = \lambda_{p} = 0
$$

Lorsqu'une famille n'est pas libre, on dit qu'elle est liée.

Commentaires : une famille $(x_{i})_{1\leqslant i\leqslant p}$ est génératrice dans E si tout vecteur de E peut s'écrire comme combinaison linéaire des $x_{i}$. Une famille $(x_{i})_{1\leqslant i\leqslant p}$ est libre si la seule combinaison linéaire des $x_{i}$ qui donne $0_{E}$ est la combinaison linéaire obtenue en prenant tous les $\lambda_{i}$ nuls.

Proposition 17.8.— Propriétés des familles libres et génératrices —. Soit E un espace vectoriel, F une famille de vecteurs de E.

- Si  $0 \in F$, alors F est liée.

- Si  $\mathcal{F} = (u)$, alors F est libre si et seulement si  $u \neq 0$.

- Si  $\mathcal{F} = (u; v)$, alors F est libre si et seulement si u et v ne sont pas colinéaires.

- Si F est libre et  $L \subseteq F$  est une sous-famille de F, alors L est libre.

- Si F est liée, et  $F \subseteq L$  est une sur-famille de F, alors L est liée.

- Si F est génératrice et  $F \subseteq G$  est une sur-famille de F, alors G est génératrice.

Proposition 17.9.— Soit $\mathcal{F} = (x_i)_{i\in I}$ une famille libre de vecteurs de $E$, $y$ un vecteur de $E$. Si $\mathcal{F} \cup \{y\}$ est liée, alors $y$ est combinaison linéaire des $(x_i)_{i\in I}$.

### Bases de l'espace vectoriel E

Définition : Soit E un K-espace vectoriel.

- On dit que la famille $(x_{i})_{1\leqslant i\leqslant n}$ est une base de $E$ si elle est libre et génératrice de $E$.

Théorème 17.10.— Caractérisation des bases —. Soit E un espace vectoriel,  $\mathcal{B} = (x_{i})_{1 \leqslant i \leqslant n}$  une famille de vecteurs de E.

$\mathcal{B}$  est un base de E si et seulement si

tout vecteur x de E s'écrit, de manière unique, comme combinaison linéaire des  $(x_{i})_{1 \leqslant i \leqslant n}$

Vocabulaire : Soit $\mathcal{B} = (x_i)_{1 \leqslant i \leqslant n}$ une base de $E$. Les scalaires $(\lambda_i)_{1 \leqslant i \leqslant n}$ tels que $x = \sum_{1 \leqslant i \leqslant n} \lambda_i \cdot x_i$ s'appellent les coordonnées du vecteur $x$ dans la base $\mathcal{B}$.

<!-- p. 6 -->
### Méthodes

### Espaces vectoriels et sous-espaces vectoriels

### Espaces vectoriels de référence

## L9 p. 2, lignes 44-60
5.3. Sous-espaces vectoriels supplémentaires

<!-- p. 3 -->
### B. Espaces vectoriels de dimension finie

Programme

<table><tr><td>CONTENUS</td><td>CAPACITES &amp; COMMENTAIRES</td></tr><tr><td colspan="2">b) Familles finies de vecteurs</td></tr><tr><td>Famille génératrice.Famille libre, liée.Base, coordonnées.</td><td>Ajout d&#x27;un vecteur à une famille libre.Liberté d&#x27;une famille de polynômes à degrés distincts.Bases canoniques de  $K^n$ ,  $\mathcal{M}_{n,p}(K)$ ,  $K_n[X]$ . Bases de polynômes à degrés échelonnées dans  $K_n[X]$ .</td></tr><tr><td colspan="2">a) Existence de bases</td></tr><tr><td>Un espace vectoriel est dit de dimension finie s&#x27;il possède une famille génératrice finie.Si  $(x_i)_{1 \leq i \leq n}$  engendre  $E$  et si  $(x_i)_{i \in I}$  est libre pour une certaine partie  $I$  de  $\{1, \ldots, n\}$ , alors il existe une partie  $J$  de  $\{1, \ldots, n\}$  contenant  $I$  pour laquelle  $(x_j)_{j \in J}$  est une base de  $E$ .</td><td>Existence de bases en dimension finie.Théorèmes de la base extraite (de toute famille génératrice on peut extraire une base), de la base incomplète (toute famille libre peut être complétée en une base).</td></tr><tr><td colspan="2">a) Dimension finie</td></tr><tr><td>Dans un espace engendré par  $n$  vecteurs, toute famille de  $n + 1$  vecteurs est liée.Dimension d&#x27;un espace de dimension finie.Dans un espace de dimension  $n$ , caractérisation des bases comme familles libres ou génératrices de  $n$  vecteurs.Rang d&#x27;une famille finie de vecteurs.</td><td>Dimensions de  $K^n$ , de  $K_n[X]$ , de  $\mathcal{M}_{n,p}(K)$ .Dimension de l&#x27;espace des solutions d&#x27;une équation différentielle linéaire homogène d&#x27;ordre 1, de l&#x27;espace des solutions d&#x27;une équation différentielle linéaire homogène d&#x27;ordre 2 à coefficients constants, de l&#x27;espace des suites vérifiant une relation de récurrence linéaire homogène d&#x27;ordre 2 à coefficients constants.</td></tr><tr><td colspan="2">d) Sous-espaces et dimension finie</td></tr><tr><td>Dimension d&#x27;un sous-espace de dimension finie, cas d&#x27;égalité.Dimension d&#x27;une somme de deux sous-espaces : formule de Grassmann.Tout sous-espace d&#x27;un espace de dimension fini possède un supplémentaire. Caractérisation dimensionnelle des couples de sous-espaces supplémentaires.Base adaptée à un sous-espace, à une décomposition en somme directe de deux sous-espaces.</td><td></td></tr></table>

### Sommaire

### 1. Famille libre

1. 1. Définition
1. 2. Famille liée
1. 3. Base

## L9 p. 4, lignes 107-131
- [Th] : L'intersection de deux sous-espaces vectoriels est un sous-espace vectoriel.

- Th : L'ensemble des combinaisons linéaires de $n$ vecteurs de $E$ est un sous-espace vectoriel de $E$.

- Déf : Droite vectorielle, plan vectoriel.

- Déf : Famille génératrice d'un espace vectoriel.

– Th : Soit F une famille génératrice d'un espace vectoriel E. Les familles suivantes restent des familles génératrices de E :

- en échangeant deux vecteurs.

- En multipliant un vecteur par un scalaire non nul.

- En ajoutant à un vecteur une combinaison linéaire des autres.

- En retirant un vecteur qui soit combinaison linéaire des autres.

- Déf : Somme de deux sous-espaces vectoriels.

- [Th]: La somme de deux sous-espaces vectoriels est un sous-espace vectoriel.

- Déf : Somme directe.

- Th : Caractérisation de la somme directe par l'intersection nulle.

## L9 p. 4, lignes 163-189
que l'intersection est réduite au vecteur nul.

### B. Espaces vectoriels de dimension finie

### CONNAÎTRE

- Déf : Famille libre.

- Prop : Si on enlève un vecteur à une famille libre, elle reste libre.

- Prop : Toute famille de polynômes de degrés deux à deux distincts est libre.

- Déf : Famille liée.

- Déf : Base.

- Th : Caractérisation : une famille de vecteurs est une base ssi cette famille est libre et génératrice.

- Prop : Soit $\mathcal{B}$ une famille de vecteurs et $F = \operatorname{Vect}(\mathcal{B})$. B est une base de $F$ ssi $\mathcal{B}$ est une famille libre de $F$.

- Déf : Espace vectoriel de dimension finie.

– Th : Théorème de la base extraite.

– Th : Théorème de la base incomplète.

- Prop : Une famille de $n+1$ vecteurs qui sont combinaison linéaire de $n$ vecteurs, est liée.

## L9 p. 8, lignes 463-504
Définition : Plan vectoriel
Soit E un K-espace vectoriel.
On appelle plan vectoriel de E, tout ensemble de vecteurs engendré par deux vecteurs de E,
vecteurs n'appartenant pas à la même droite vectorielle.
```

### 3. Intersection de sous-espaces vectoriels

### 4. 2. Famille génératrice d'un espace vectoriel

Définition : Famille génératrice d'un espace vectoriel

Soit E un K-espace vectoriel. Soit  $n \in N^{*}$.

On dit que les vecteurs  $u_{1}, u_{2}, \ldots, u_{n}$  forment une famille génératrice de E (ou qu'ils engendrent E) si E est un K-espace vectoriel engendré par  $u_{1}, u_{2}, \ldots, u_{n}$, ie si  $E = \text{Vect}(u_{1}, u_{2}, \ldots, u_{n})$.

Autrement dit, si tout vecteur de E est une combinaison linéaire de  $u_{1}, u_{2}, \ldots, u_{n}$.

<!-- p. 9 -->
Soit E un K-espace vectoriel. Soit F et G deux sous-espaces vectoriels de E. La somme  $F + G$  est un sous-espace vectoriel de E.

Soit E un K-espace vectoriel et  $\mathcal{F}=(u_{1},u_{2},...,u_{n})$  une famille génératrice de E.

Alors les familles suivantes sont encore génératrices de E :

(i) La famille obtenue en échangeant deux vecteurs de F.

(ii) La famille obtenue en multipliant un vecteur de F par un scalaire non nul.

(iii) La famille obtenue en ajoutant à un des vecteurs de F une combinaison linéaire des autres.

(iv) La famille obtenue en retirant de F un vecteur qui serait combinaison linéaire des autres.

Remarque : On peut aussi ajouter à une famille génératrice des vecteurs qui sont des combinaisons linéaires des autres. Mais cela présente, on le verra, peu d'intérêt !

### 5. Somme de sous-espaces vectoriels 5. 1. Définition

Définition : Somme de sous-espaces vectoriels

Soit E un K-espace vectoriel et F et G deux sous-espaces vectoriels de E. On appelle somme de F et de G l'ensemble noté  $F + G$  des vecteurs qui sont la somme d'un vecteur de F et d'un vecteur de G :

$F + G = \{u \in E / u = f + g \text{ avec } f \in F \text{ et } g \in G\}$.

## L9 p. 9, lignes 550-689
Soit F et G deux sous-espaces vectoriels d'un espace vectoriel E.
• F et G sont supplémentaires dans E ssi ∀ u ∈ E, il existe un unique couple de vecteurs f ∈ F et g ∈ G tel que u = f + g.
• F et G sont supplémentaires dans E ssi E = F + G et F ∩ G = {0}.
```

<!-- p. 10 -->
### 1. Famille libre

### 1. 1. Définition

Définition : Famille libre

Soit $p \in \mathbb{N}^*$ et $E$ un espace vectoriel sur $K$ et $\mathcal{F} = (u_1; u_2; \ldots; u_p)$ une famille de $p$ vecteurs de $E$. On dit que la famille $\mathcal{F}$ est libre si l'équation $x_1u_1 + x_2u_2 + \ldots + x_pu_p = 0_E$ d'inconnues les scalaires de $K, x_1, x_2, \ldots, x_p$ admet pour unique solution $x_1 = x_2 = \ldots = x_p = 0$. ie $\forall (x_1, x_2, \ldots, x_p) \in K^p, x_1u_1 + x_2u_2 + \ldots + x_pu_p = 0_E \Rightarrow x_1 = x_2 = \ldots = x_p = 0$.

Autrement dit, la seule combinaison linéaire nulle est celle dont tous les coefficients sont nuls.

### Méthode

Pour démontrer qu'une famille $\mathfrak{F} = (u_1; u_2; \ldots; u_p)$ est libre, on prend $p$ scalaires $x_1, x_2, \ldots, x_p$ de $K$. On forme l'équation $x_1u_1 + x_2u_2 + \ldots + x_pf_p = 0_E$, d'inconnues $x_1, \ldots, x_p$, que l'on cherche à résoudre. Si la seule solution est le $p$-uplet $(0; \ldots; 0)$, alors la famille est libre.

Propriété

```txt
Si on enlève un vecteur à une famille libre, elle reste libre.
```

### Conséquence

On peut enlever autant de vecteurs que l'on veut à une famille libre, elle reste libre.

Propriété : Unicité de l'écriture

Soit $p \in \mathbb{N}^*$ et $(u_1, u_2, \ldots, u_p)$ une famille libre d'un $K$-espace vectoriel $E$. Soit $(x_1; \ldots; x_p; y_1; \ldots; y_p) \in K^{2p}$. Si $x_1u_1 + x_2u_2 + \ldots + x_pf_p = y_1u_1 + y_2u_2 + \ldots + y_pf_p$. Alors $x_1 = y_1, \ldots, x_p = y_p$.

Méthode : identification

Soit deux vecteurs d'un espace vectoriel, exprimés en fonction de vecteurs d'une famille libre.

Les deux vecteurs sont égaux si et seulement si on peut identifier les composantes des différents vecteurs de la famille.

### Propriété

Dans $K[X]$, toute famille de polynômes de degrés deux à deux distincts est une famille libre.

On dit aussi que la famille de polynômes est échelonnée en degrés.

### 1. 2. Famille liée

Définition : famille liée

Une famille de vecteurs est liée si elle n'est pas libre.

Autrement dit, cela revient à dire qu'une famille de vecteurs $(u_{1}; u_{2}; \ldots; u_{p})$ est liée s'il existe des scalaires, non tous nuls, $x_{1}, x_{2}, \ldots, x_{p}$, tels que $x_{1}u_{1} + x_{2}u_{2} + \ldots + x_{p}u_{p} = 0_{E}$.

### Théorème

Une famille de vecteurs est liée ssi l'un des vecteurs de cette famille est combinaison linéaire d'autres vecteurs de cette famille.

Vocabulaire

- Lorsque la famille $\mathfrak{F} = (u_1; u_2; \ldots; u_p)$ est liée, alors la relation $x_1u_1 + x_2u_2 + \ldots + x_pu_p = 0_E$ s'appelle une relation de dépendance linéaire entre $u_1, u_2, \ldots, u_p$.

On dit aussi que les vecteurs $u_{1}, u_{2}, \ldots, u_{p}$ sont linéairement dépendants.

- En revanche, si la famille $\mathcal{F} = (u_1; u_2; \ldots; u_p)$ est libre, on dira que les vecteurs $u_1, u_2, \ldots, u_p$ sont linéairement indépendants.

Cas particuliers

- Une famille $(u)$ ne contenant qu'un seul vecteur est libre $\underline{\mathbf{ssi}}$ $u \neq 0$ car $\lambda u = 0 \Rightarrow \lambda = 0$ ou $u = 0$.

Donc l'équation $\lambda u = 0$ n'a que la solution $\lambda = 0$ lorsque $u \neq 0$.

- Une famille de deux vecteurs $(u; v)$ est liée $\underline{\mathbf{ssi}}$ l'un des deux vecteurs est combinaison linéaire de l'autre, ce qui se traduit par $u = av$ ou $v = bu$, avec $(a; b) \in \mathbb{R}^2$.

<!-- p. 11 -->
Dans l'ensemble $\mathcal{O}_P$ des vecteurs du plan, une famille de deux vecteurs est libre $\underline{\mathbf{ssi}}$ ces deux vecteurs ne sont pas colinéaires. $\underline{\mathbf{ssi}}$ ils forment une base du plan.

On retiendra les schémas :

(u ; v) est une famille libre

![Figure](figures/ev-dim-finie-4-p11-1.jpg)

(u ; v) est une famille liée

![Figure](figures/ev-dim-finie-4-p11-2.jpg)

- Une famille de trois vecteurs ( $u; v: w$ ) est liée $\underline{\mathbf{ssi}}$ l'un des trois vecteurs est combinaison linéaire des deux autres, ce qui se traduit par exemple par $w = au + bv$, avec $(a; b) \in \mathbb{R}^2$.

Dans l'ensemble $\mathcal{O}_E$ des vecteurs de l'espace, une famille de trois vecteurs est libre $\underline{\mathbf{ssi}}$ ces trois vecteurs ne sont pas coplanaires. $\underline{\mathbf{ssi}}$ ils forment une base de l'espace.

On retiendra les schémas :

$(u ; v ; w)$ est une famille libre $(u ; v)$ est une famille libre
et $(u ; v ; w)$ est une famille liée

![Figure](figures/ev-dim-finie-4-p11-3.jpg)

![Figure](figures/ev-dim-finie-4-p11-4.jpg)

- Une famille contenant le vecteur nul est nécessairement liée.

Une ramine contellaient le vecteur nul est nécessairement lieu.
Prenons la famille $(u_{1};\ldots;u_{n};0_{E})$. Comme le vecteur nul $0_{E}$, s'écrit: $0_{E}=0.u_{1}+\ldots+0.u_{n}$, Alors $0_{E}$ est combinaison linéaire des autres vecteurs.

Alors $0_{E}$ est combinaison linéaire des autres vecteurs.

### 1.3. Base

Définition : Base d'une famille

La famille $\mathcal{B} = (e_1; e_2; \ldots; e_n)$ est une base de l'espace vectoriel $E$ si tout vecteur de $E$ s'écrit de façon unique sous forme d'une combinaison linéaire des vecteurs $e_1, \ldots, e_n$.

$ie \forall u \in E, \exists ! (x_1; x_2; \ldots; x_n) \in K^n, u = x_1e_1 + x_2e_2 + \ldots + x_ne_n$.

On dit alors que $(x_{1}; x_{2}; \ldots; x_{n})$ sont les composantes de u dans la base B.

Exemples : • La base canonique de $K^{n}$ est $(e_{i})_{i\in[[1;n]]}$ où $\forall i\in[[1;n]], e_{i}$ est le n-uplet nul ayant un 1 pour i-ème composante.
• La base canonique de K[X] est $(1; X; ..; X^{n})$.

- La base canonique de $\mathcal{M}_{n,p}(\boldsymbol{K})$ est la famille $(E_{i,j})_{1\leq i\leq n}$ et $1\leq j\leq p$ où $E_{i,j}$ est la matrice nulle ayant un 1 au coefficient de la $i$ -ème ligne et $j$ -ème colonne.

Propriété

Soit $E$ un $\pmb{K}$ -espace vectoriel. Toute base de $E$ est une famille génératrice de $E$.

Propriété

Soit $E$ un $\pmb{K}$ -espace vectoriel. Toute base de $E$ est une famille libre de $E$.

Théorème : Caractérisation d'une base

Soit $E$ un $\mathbf{K}$ -espace vectoriel et $\mathfrak{B} = (e_1; e_2; \ldots; e_n)$ une famille de vecteurs de $E$. $\mathfrak{B}$ est une base de $E \Leftrightarrow \mathfrak{B}$ est une famille libre et génératrice de $E$.

Conséquence

Soit E un K-espace vectoriel et  $(u_{1};\ldots;u_{n})$  une famille de vecteurs de E. Soit  $F=\operatorname{Vect}(u_{1};\ldots;u_{n})$.

$(u_{1};\ldots;u_{n})$  est une base de  $F\Leftrightarrow(u_{1};\ldots;u_{n})$  est une famille libre de F.

## L10 p. 45, lignes 1266-1477
$$
u = \lambda_{1} v_{1} + \lambda_{2} v_{2} + \dots + \lambda_{p} v_{p}
$$

(où $\lambda_1, \lambda_2, \ldots, \lambda_p$ sont des éléments de $\mathbb{K}$ ) est appelé combinaison linéaire des vecteurs $v_1, v_2, \ldots, v_p$. Les scalaires $\lambda_1, \lambda_2, \ldots, \lambda_p$ sont appelés coefficients de la combinaison linéaire.

### 1.2. Définition

Définition 2.

Une famille $\{v_{1}, v_{2}, \ldots, v_{p}\}$ de E est une famille libre ou linéairement indépendante si toute combinaison linéaire nulle

$$
\lambda_{1} \nu_{1} + \lambda_{2} \nu_{2} + \dots + \lambda_{p} \nu_{p} = 0
$$

est telle que tous ses coefficients sont nuls, c'est-à-dire

$$
\lambda_{1} = 0, \quad \lambda_{2} = 0, \quad \ldots \quad \lambda_{p} = 0.
$$

Dans le cas contraire, c'est-à-dire s'il existe une combinaison linéaire nulle à coefficients non tous nuls, on dit que la famille est liée ou linéairement dépendante. Une telle combinaison linéaire s'appelle alors une relation de dépendance linéaire entre les $v_{j}$.

<!-- p. 46 -->
### 1.3. Premiers exemples

Pour des vecteurs de $\mathbb{R}^{n}$, décider si une famille $\{\nu_{1},\ldots,\nu_{p}\}$ est libre ou liée revient à résoudre un système linéaire.

Exemple 1.

Dans le R-espace vectoriel $R^{3}$, considérons la famille

$$
\left\{\left( \begin{array}{c} 1 \\ 2 \\ 3 \end{array} \right), \left( \begin{array}{c} 4 \\ 5 \\ 6 \end{array} \right), \left( \begin{array}{c} 2 \\ 1 \\ 0 \end{array} \right) \right\}.
$$

On souhaite déterminer si elle est libre ou liée. On cherche des scalaires $(\lambda_{1}, \lambda_{2}, \lambda_{3})$ tels que

$$
\lambda_{1} \left( \begin{array}{c} 1 \\ 2 \\ 3 \end{array} \right) + \lambda_{2} \left( \begin{array}{c} 4 \\ 5 \\ 6 \end{array} \right) + \lambda_{3} \left( \begin{array}{c} 2 \\ 1 \\ 0 \end{array} \right) = \left( \begin{array}{c} 0 \\ 0 \\ 0 \end{array} \right)
$$

ce qui équivaut au système :

$$
\left\{ \begin{array}{l c l c l c l} \lambda_{1} & + & 4 \lambda_{2} & + & 2 \lambda_{3} & = & 0 \\ 2 \lambda_{1} & + & 5 \lambda_{2} & + & \lambda_{3} & = & 0 \\ 3 \lambda_{1} & + & 6 \lambda_{2} & & & = & 0 \end{array} \right.
$$

On calcule (voir un peu plus bas) que ce système est équivalent à :

$$
\left\{ \begin{array}{l l l l l} \lambda_{1} & - & 2 \lambda_{3} & = & 0 \\ & \lambda_{2} & + & \lambda_{3} & = & 0 \end{array} \right.
$$

Ce système a une infinité de solutions et en prenant par exemple $\lambda_{3}=1$ on obtient $\lambda_{1}=2$ et $\lambda_{2}=-1$, ce qui fait que

$$
2 \left( \begin{array}{c} 1 \\ 2 \\ 3 \end{array} \right) - \left( \begin{array}{c} 4 \\ 5 \\ 6 \end{array} \right) + \left( \begin{array}{c} 2 \\ 1 \\ 0 \end{array} \right) = \left( \begin{array}{c} 0 \\ 0 \\ 0 \end{array} \right).
$$

La famille

$$
\left\{\left( \begin{array}{c} 1 \\ 2 \\ 3 \end{array} \right), \left( \begin{array}{c} 4 \\ 5 \\ 6 \end{array} \right), \left( \begin{array}{c} 2 \\ 1 \\ 0 \end{array} \right) \right\}
$$

est donc une famille liée.

Voici les calculs de la réduction de Gauss sur la matrice associée au système :

$$
\left( \begin{array}{ccc} 1 & 4 & 2 \\ 2 & 5 & 1 \\ 3 & 6 & 0 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 4 & 2 \\ 0 & -3 & -3 \\ 0 & -6 & -6 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 4 & 2 \\ 0 & -3 & -3 \\ 0 & 0 & 0 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 4 & 2 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 0 & -2 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{array} \right)
$$

Exemple 2.

Soient $v_1 = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$, $v_2 = \begin{pmatrix} 2 \\ -1 \\ 0 \end{pmatrix}$, $v_3 = \begin{pmatrix} 2 \\ 1 \\ 1 \end{pmatrix}$. Est-ce que la famille $\{v_1, v_2, v_3\}$ est libre ou liée? Résolvons le système linéaire correspondant à l'équation $\lambda_1 v_1 + \lambda_2 v_2 + \lambda_3 v_3 = 0$ :

$$
\left\{ \begin{array}{ccccccc} \lambda_{1} & + & 2 \lambda_{2} & + & 2 \lambda_{3} & = & 0 \\ \lambda_{1} & - & \lambda_{2} & + & \lambda_{3} & = & 0 \\ \lambda_{1} & & & + & \lambda_{3} & = & 0 \end{array} \right.
$$

On résout ce système et on trouve comme seule solution $\lambda_{1}=0,\lambda_{2}=0,\lambda_{3}=0$. La famille $\{v_{1},v_{2},v_{3}\}$ est donc une famille libre.

Exemple 3.

Soient $v_{1}=\begin{pmatrix}2\\-1\\0\\3\end{pmatrix}$, $v_{2}=\begin{pmatrix}1\\2\\5\\-1\end{pmatrix}$ et $v_{3}=\begin{pmatrix}7\\-1\\5\\8\end{pmatrix}$. Alors $\{v_{1},v_{2},v_{3}\}$ forme une famille liée, car

$$
3 \nu_{1} + \nu_{2} - \nu_{3} = 0.
$$

<!-- p. 47 -->
### 1.4. Autres exemples

### Exemple 4.

Les polynômes $P_{1}(X)=1-X$, $P_{2}(X)=5+3X-2X^{2}$ et $P_{3}(X)=1+3X-X^{2}$ forment une famille liée dans l'espace vectoriel R[X], car

$$
3 P_{1} (X) - P_{2} (X) + 2 P_{3} (X) = 0.
$$

Exemple 5.

Dans le R-espace vectoriel $\mathcal{F}(\mathbb{R},\mathbb{R})$ des fonctions de R dans R, on considère la famille $\{\cos,\sin\}$. Montrons que c'est une famille libre. Supposons que l'on ait $\lambda\cos+\mu\sin=0$. Cela équivaut à

$$
\forall x \in \mathbb {R} \quad \lambda \cos (x) + \mu \sin (x) = 0.
$$

En particulier, pour x = 0, cette égalité donne $\lambda = 0$. Et pour $x = \frac{\pi}{2}$, elle donne $\mu = 0$. Donc la famille $\{\cos, \sin\}$ est libre. En revanche la famille $\{\cos^{2}, \sin^{2}, 1\}$ est liée car on a la relation de dépendance linéaire $\cos^{2} + \sin^{2} - 1 = 0$. Les coefficients de dépendance linéaire sont $\lambda_{1} = 1, \lambda_{2} = 1, \lambda_{3} = -1$.

### 1.5. Famille liée

Soit E un K-espace vectoriel. Si $v \neq 0$, la famille à un seul vecteur $\{v\}$ est libre (et liée si v = 0). Considérons le cas particulier d'une famille de deux vecteurs.

Proposition 1.

La famille $\{v_{1}, v_{2}\}$ est liée si et seulement si $v_{1}$ est un multiple de $v_{2}$ ou $v_{2}$ est un multiple de $v_{1}$.

Ce qui se reformule ainsi par contraposition : « La famille $\{v_{1}, v_{2}\}$ est libre si et seulement si $v_{1}$ n'est pas un multiple de $v_{2}$ et $v_{2}$ n'est pas un multiple de $v_{1}$. »

Démonstration.

- Supposons la famille $\{v_1, v_2\}$ liée, alors il existe $\lambda_1, \lambda_2$ non tous les deux nuls tels que $\lambda_1 v_1 + \lambda_2 v_2 = 0$. Si c'est $\lambda_1$ qui n'est pas nul, on peut diviser par $\lambda_1$, ce qui donne $v_1 = -\frac{\lambda_2}{\lambda_1} v_2$ et $v_1$ est un multiple de $v_2$. Si c'est $\lambda_2$ qui n'est pas nul, alors de même $v_2$ est un multiple de $v_1$.

- Réciproquement, si $v_1$ est un multiple de $v_2$, alors il existe un scalaire $\mu$ tel que $v_1 = \mu v_2$, soit $1v_1 + (-\mu)v_2 = 0$, ce qui est une relation de dépendance linéaire entre $v_1$ et $v_2$ puisque $1 \neq 0$ : la famille $\{v_1, v_2\}$ est alors liée. Même conclusion si c'est $v_2$ qui est un multiple de $v_1$.

Généralisons tout de suite cette proposition à une famille d'un nombre quelconque de vecteurs.

### Théorème 1.

Soit E un K-espace vectoriel. Une famille $\mathcal{F} = \{v_1, v_2, \ldots, v_p\}$ de $p \geqslant 2$ vecteurs de E est une famille liée si et seulement si au moins un des vecteurs de $\mathcal{F}$ est combinaison linéaire des autres vecteurs de $\mathcal{F}$.

Démonstration. C'est essentiellement la même démonstration que ci-dessus.

- Supposons d'abord $\mathcal{F}$ liée. Il existe donc une relation de dépendance linéaire

$$
\lambda_{1} v_{1} + \lambda_{2} v_{2} + \dots + \lambda_{p} v_{p} = 0,
$$

avec $\lambda_{k} \neq 0$ pour au moins un indice $k$. Passons tous les autres termes à droite du signe égal. Il vient

$$
\lambda_{k} \nu_{k} = -\lambda_{1} \nu_{1} - \lambda_{2} \nu_{2} - \dots - \lambda_{p} \nu_{p},
$$

$$
\nu_{k} = -\frac {\lambda_{1}}{\lambda_{k}} \nu_{1} - \frac {\lambda_{2}}{\lambda_{k}} \nu_{2} - \dots - \frac {\lambda_{p}}{\lambda_{k}} \nu_{p},
$$

où $v_k$ ne figure pas au second membre. Comme $\lambda_k \neq 0$, on peut diviser cette égalité par $\lambda_k$ et l'on obtient c'est-à-dire que $v_k$ est combinaison linéaire des autres vecteurs de $\mathcal{F}$, ce qui peut encore s'écrire $v_k \in \text{Vect}\left(\mathcal{F} \setminus \{v_k\}\right)$ (avec la notation ensembliste $A \setminus B$ pour l'ensemble des éléments de $A$ qui n'appartiennent pas à $B$ ).

<!-- p. 48 -->
- Réciproquement, supposons que pour un certain $k$, on ait $\nu_{k} \in \mathrm{Vect}\left(\mathcal{F} \setminus \{\nu_{k}\}\right)$. Ceci signifie que l'on peut écrire

$$
\nu_{k} = \mu_{1} \nu_{1} + \mu_{2} \nu_{2} + \dots + \mu_{p} \nu_{p},
$$

où $v_{k}$ ne figure pas au second membre. Passant $v_{k}$ au second membre, il vient

$$
0 = \mu_{1} v_{1} + \mu_{2} v_{2} + \dots - v_{k} + \dots + \mu_{p} v_{p},
$$

ce qui est une relation de dépendance linéaire pour $\mathcal{F}$ (puisque $-1 \neq 0$ ) et ainsi la famille $\mathcal{F}$ est liée.

### 1.6. Interprétation géométrique de la dépendance linéaire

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

## L10 p. 49, lignes 1482-1760
5. Montrer que si $f: E \to F$ est une application linéaire injective et que $\{v_1, \ldots, v_p\}$ est une famille libre de $E$, alors $\{f(v_1), \ldots, f(v_p)\}$ est une famille libre de $F$.

### 2. Famille génératrice

Soit $E$ un espace vectoriel sur un corps $\mathbb{K}$.

### 2.1. Définition

### Définition 3.

Soient $v_1, \ldots, v_p$ des vecteurs de $E$. La famille $\{v_1, \ldots, v_p\}$ est une famille génératrice de l'espace vectoriel $E$ si tout vecteur de $E$ est une combinaison linéaire des vecteurs $v_1, \ldots, v_p$.

Ce qui peut s'écrire aussi :

$$
\forall \nu \in E \qquad \exists \lambda_{1}, \ldots , \lambda_{p} \in \mathbb {K} \qquad \nu = \lambda_{1} \nu_{1} + \dots + \lambda_{p} \nu_{p}
$$

On dit aussi que la famille $\{v_{1},\ldots,v_{p}\}$ engendre l'espace vectoriel $E$.
Cette notion est bien sûr liée à la notion de sous-espace vectoriel engendré : les vecteurs $\{v_{1},\ldots,v_{p}\}$ forment une famille génératrice de $E$ si et seulement si $E=\operatorname{Vect}(v_{1},\ldots,v_{p})$.

### 2.2. Exemples

### Exemple 6.

Considérons par exemple les vecteurs $v_{1}=\begin{pmatrix}1\\0\\0\end{pmatrix}$, $v_{2}=\begin{pmatrix}0\\1\\0\end{pmatrix}$ et $v_{3}=\begin{pmatrix}0\\0\\1\end{pmatrix}$ de $E=R^{3}$. La famille $\{v_{1},v_{2},v_{3}\}$ est génératrice car tout vecteur $v=\begin{pmatrix}x\\y\\z\end{pmatrix}$ de $R^{3}$ peut s'écrire

$$
\left( \begin{array}{c} x \\ y \\ z \end{array} \right) = x \left( \begin{array}{c} 1 \\ 0 \\ 0 \end{array} \right) + y \left( \begin{array}{c} 0 \\ 1 \\ 0 \end{array} \right) + z \left( \begin{array}{c} 0 \\ 0 \\ 1 \end{array} \right).
$$

Les coefficients sont ici $\lambda_{1}=x,\lambda_{2}=y,\lambda_{3}=z$.

### Exemple 7.

Soient maintenant les vecteurs $v_{1}=\begin{pmatrix}1\\1\\1\end{pmatrix}$, $v_{2}=\begin{pmatrix}1\\2\\3\end{pmatrix}$ de $E=R^{3}$. Les vecteurs $\{v_{1},v_{2}\}$ ne forment pas une famille génératrice de $R^{3}$. Par exemple, le vecteur $v=\begin{pmatrix}0\\1\\0\end{pmatrix}$ n'est pas dans $\operatorname{Vect}(v_{1},v_{2})$. En effet, si c'était le cas, alors il existerait $\lambda_{1},\lambda_{2}\in R$ tels que $v=\lambda_{1}v_{1}+\lambda_{2}v_{2}$. Ce qui s'écrirait aussi $\begin{pmatrix}0\\1\\0\end{pmatrix}=\lambda_{1}\begin{pmatrix}1\\1\\1\end{pmatrix}+\lambda_{2}\begin{pmatrix}1\\2\\3\end{pmatrix}$, d'où le système linéaire :

$$
\left\{ \begin{array}{r c l} \lambda_{1} + \lambda_{2} & = & 0 \\ \lambda_{1} + 2 \lambda_{2} & = & 1 \\ \lambda_{1} + 3 \lambda_{2} & = & 0 \end{array} \right.
$$

Ce système n'a pas de solution. (La première et la dernière ligne impliquent $\lambda_{1}=0,\lambda_{2}=0$, ce qui est incompatible avec la deuxième.)

<!-- p. 50 -->
### Exemple 8.

Soit $E = \mathbb{R}^2$

- Soient $v_1 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ et $v_2 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$. La famille $\{v_1, v_2\}$ est génératrice de $\mathbb{R}^2$ car tout vecteur de $\mathbb{R}^2$ se décompose comme $\begin{pmatrix} x \\ y \end{pmatrix} = x \begin{pmatrix} 1 \\ 0 \end{pmatrix} + y \begin{pmatrix} 0 \\ 1 \end{pmatrix}$.

- Soient maintenant $v_1' = \binom{2}{1}$ et $v_2' = \binom{1}{1}$. Alors $\{v_1', v_2'\}$ est aussi une famille génératrice. En effet, soit $v = \binom{x}{y}$ un élément quelconque de $\mathbb{R}^2$. Montrer que $v$ est combinaison linéaire de $v_1'$ et $v_2'$ revient à démontrer l'existence de deux réels $\lambda$ et $\mu$ tels que $v = \lambda v_1' + \mu v_2'$. Il s'agit donc d'étudier l'existence de solutions au système :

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

Démonstration. C'est une conséquence immédiate de la définition de Vect F et de Vect F'.

Nous chercherons bientôt à avoir un nombre minimal de générateurs. Voici une proposition sur la réduction d'une famille génératrice.

### Proposition 4.

Si la famille de vecteurs $\{v_{1},\ldots,v_{p}\}$ engendre E et si l'un des vecteurs, par exemple $v_{p}$, est combinaison linéaire des autres, alors la famille $\{v_{1},\ldots,v_{p}\}\setminus\{v_{p}\}=\{v_{1},\ldots,v_{p-1}\}$ est encore une famille génératrice de E.

Démonstration. En effet, comme les vecteurs $v_1, \ldots, v_p$ engendrent $E$, alors pour tout élément $v$ de $E$, il existe des scalaires $\lambda_1, \ldots, \lambda_p$ tels que

$$
\nu = \lambda_{1} \nu_{1} + \dots + \lambda_{p} \nu_{p}.
$$

Or l'hypothèse $v_{p}$ est combinaison linéaire des vecteurs $v_{1},\ldots,v_{p-1}$ se traduit par l'existence de scalaires $\alpha_{1},\ldots,\alpha_{p-1}$ tels que

$$
\nu_{p} = \alpha_{1} \nu_{1} + \dots + \alpha_{p - 1} \nu_{p - 1}.
$$

Alors, le vecteur ν s'écrit :

$$
\nu = \lambda_{1} \nu_{1} + \dots + \lambda_{p - 1} \nu_{p - 1} + \lambda_{p} \left(\alpha_{1} \nu_{1} + \dots + \alpha_{p - 1} \nu_{p - 1}\right).
$$

Donc

$$
\nu = \left(\lambda_{1} + \lambda_{p} \alpha_{1}\right) \nu_{1} + \dots + \left(\lambda_{p - 1} + \lambda_{p} \alpha_{p - 1}\right) \nu_{p - 1},
$$

ce qui prouve que v est combinaison linéaire des vecteurs $v_{1},\ldots,v_{p-1}$. Ceci achève la démonstration. Il est clair que si l'on remplace $v_{p}$ par n'importe lequel des vecteurs $v_{i}$, la démonstration est la même. ☐

<!-- p. 51 -->
Mini-exercices.

1. À quelle condition sur $t \in \mathbb{R}$, la famille $\left\{\binom{0}{t-1}, \binom{t}{-t}\binom{t^2-t}{t-1}\right\}$ est une famille génératrice de $\mathbb{R}^2$ ?

2. Même question avec la famille $\left\{\binom{1}{0}_{t}\binom{1}{t^{2}}\binom{1}{t^{2}}_{1}\right\}$ de $\mathbb{R}^3$.

3. Montrer qu'une famille de vecteurs contenant une famille génératrice est encore une famille génératrice de E.

4. Montrer que si $f: E \to F$ est une application linéaire surjective et que $\{v_1, \ldots, v_p\}$ est une famille génératrice de $E$, alors $\{f(v_1), \ldots, f(v_p)\}$ est une famille génératrice de $F$.

### 3. Base

La notion de base généralise la notion de repère. Dans $R^{2}$, un repère est donné par un couple de vecteurs non colinéaires. Dans $R^{3}$, un repère est donné par un triplet de vecteurs non coplanaires. Dans un repère, un vecteur se décompose suivant les vecteurs d'une base. Il en sera de même pour une base d'un espace vectoriel.

![Figure](figures/ev-dim-finie-appli-3-p51-1.jpg)

### 3.1. Définition

Définition 4 (Base d'un espace vectoriel).

Soit $E$ un $\mathbb{K}$ -espace vectoriel. Une famille $\mathcal{B} = (v_{1}, v_{2}, \ldots, v_{n})$ de vecteurs de $E$ est une base de $E$ si $\mathcal{B}$ est une famille libre et génératrice.

Théorème 2.

Soit $\mathcal{B} = (v_{1}, v_{2}, \ldots, v_{n})$ une base de l'espace vectoriel $E$. Tout vecteur $v \in E$ s'exprime de façon unique comme combinaison linéaire d'éléments de $\mathcal{B}$. Autrement dit, il existe des scalaires $\lambda_{1}, \ldots, \lambda_{n} \in \mathbb{K}$ uniques tels que :

$$
\nu = \lambda_{1} \nu_{1} + \lambda_{2} \nu_{2} + \dots + \lambda_{n} \nu_{n}.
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

Cela prouve la partie existence.

- Il reste à montrer l'unicité des $\lambda_1, \lambda_2, \ldots, \lambda_n$. Soient $\mu_1, \mu_2, \ldots, \mu_n \in \mathbb{K}$ d'autres scalaires tels que $\nu = \mu_1\nu_1 + \mu_2\nu_2 + \cdots + \mu_n\nu_n$. Alors, par différence on a: $(\lambda_1 - \mu_1)\nu_1 + (\lambda_2 - \mu_2)\nu_2 + \cdots + (\lambda_n - \mu_n)\nu_n = 0$. Comme $\mathcal{B} = \{\nu_1, \ldots, \nu_n\}$ est une famille libre, ceci implique $\lambda_1 - \mu_1 = 0$, $\lambda_2 - \mu_2 = 0$, ..., $\lambda_n - \mu_n = 0$ et donc $\lambda_1 = \mu_1$, $\lambda_2 = \mu_2$, ..., $\lambda_n = \mu_n$.

### 3.2. Exemples

Exemple 10.

1. Soient les vecteurs $e_{1}=\binom{1}{0}$ et $e_{2}=\binom{0}{1}$. Alors $(e_{1},e_{2})$ est une base de $R^{2}$, appelée base canonique de $R^{2}$.

2. Soient les vecteurs $v_{1}=\binom{3}{1}$ et $v_{2}=\binom{1}{2}$. Alors $(v_{1},v_{2})$ forment aussi une base de $R^{2}$.

![Figure](figures/ev-dim-finie-appli-3-p52-2.jpg)

![Figure](figures/ev-dim-finie-appli-3-p52-3.jpg)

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

## L11 p. 13, lignes 652-723
il est immédiat que $F = \text{Vect}(u, v)$ où $u = (1, 2, 3)$ et $v = (-2, 1, -2)$. En particulier, F est un sous-espace vectoriel de $IR^{3}$.

<!-- p. 14 -->
### III Familles de vecteurs

### 1 Parties et familles génératrices

Définition 11

- On dit que $A$ est une partie génératrice de $E$ si $A$ est une partie de $E$ telle que $E = \operatorname{Vect}(A)$.

- On dit que $\mathcal{G}$ est une famille génératrice de $E$ si $\mathcal{G}$ est une famille d'éléments de $E$ telle que $E = \operatorname{Vect}(\mathcal{G})$.

Terminologie Lorsqu'une partie ou une famille est génératrice de E, on dit aussi qu'elle engendre l'espace vectoriel E.

### Parties et familles génératrices finies

Soit $n \in \mathbb{N}^*$. D'après le paragraphe précédent, nous pouvons énoncer les résultats suivants.

- Une partie $A = \{g_1, \ldots, g_n\}$ de $E$ est génératrice de $E$ si, et seulement si :

$$
\forall x \in E \quad \exists (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {K}^{n} \quad x = \sum_{i = 1}^{n} \lambda_{i} g_{i}.
$$

- Une famille $\mathcal{G} = (g_1, \ldots, g_n)$ de vecteurs de $E$ est une famille génératrice de $E$ si, et seulement si :

$$
\forall x \in E \quad \exists (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {K}^{n} \quad x = \sum_{i = 1}^{n} \lambda_{i} g_{i}.
$$

Remarque Le caractère générateur d'une famille finie de vecteurs ne dépend pas de l'ordre dans lequel sont donnés les vecteurs de cette famille.

Ex. 31. Soit $n \in \mathbb{N}^{*}$. Dans l'espace vectoriel $\mathbb{K}^{n}$, la famille $(e_{i})_{1 \leqslant i \leqslant n}$ définie par :

$$
e_{1} = (1, 0, 0, \dots , 0), \quad e_{2} = (0, 1, 0, \dots , 0), \quad \dots \quad , \quad e_{n} = (0, 0, \dots , 0, 1)
$$

est une famille génératrice de $\mathbb{K}^{n}$ puisque, pour tout vecteur $x = (x_{1},\ldots ,x_{n})\in \mathbb{K}^{n}$, on a $x = \sum_{i = 1}^{n}x_{i}e_{i}$.

Ex. 32. La famille $(1, i)$ est une famille génératrice de $\mathbb{C}$ en tant que IR-espace vectoriel.

Ex. 33. Si $n \in \mathbb{N}$, alors $(1, X, \ldots, X^n)$ est une famille génératrice de $\mathbb{IK}_n[X]$ puisque, pour tout polynôme $P$ de degré au plus $n$, il existe $(a_0, a_1, \ldots, a_n) \in \mathbb{IK}^{n+1}$ tel que :

$$
P = \sum_{k = 0}^{n} a_{k} X^{k}.
$$

Ex. 34. La famille $(E_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$ est une famille génératrice de $\mathcal{M}_{n,p}(\mathbb{IK})$ puisque toute ma-

trice $A = (a_{i,j})_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}} \in \mathcal{M}_{n,p}(\mathbb{K})$ s'écrit $A = \sum_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}} a_{i,j}E_{i,j}$.

<!-- p. 15 -->
Attention Par définition, une famille $\mathcal{G}$ génératrice de $E$ est une famille de vecteurs de $E$. Même si tout vecteur de $E$ est combinaison linéaire de la famille $\mathcal{G}$, on n'oubliera pas de s'assurer que les vecteurs de $\mathcal{G}$ appartiennent à bien à $E$ avant de conclure que $\mathcal{G}$ est génératrice de $E$.

Ex. 35. L'ensemble $E = \{(x, y) \in \mathbb{K}^2 : x = y\}$ est un $\mathbb{K}$ -espace vectoriel en tant que sous-espace vectoriel de $\mathbb{K}^2$. Si l'on pose $e_1 = (1, 0)$ et $e_2 = (0, 1)$, il est clair que tout vecteur de $E$ est combinaison linéaire de la famille $(e_1, e_2)$ car tout vecteur de $\mathbb{K}^2$ l'est. Néanmoins, $(e_1, e_2)$ n'est pas une famille génératrice de $E$ car $e_1 \notin E$ (et $e_2 \notin E$ ).

### Familles et parties génératrices quelconques

On généralise ce qui précède dans le cas des familles et parties quelconques.

- Une partie non vide $A$ de l'espace vectoriel $E$ est une partie génératrice de $E$ si, et seulement si :

## L11 p. 15, lignes 743-992
$$
\exists n \in \mathbb {N}^{*} \quad \exists (a_{1}, \dots , a_{n}) \in \mathbb {R}^{n} \quad \exists (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {R}^{n} \quad f = \sum_{k = 1}^{n} \lambda_{k} \mathbb {1}_{\{a_{k} \}}.
$$

Il ne s'agit donc pas de l'espace vectoriel $IR^{R}$, mais du sous-espace vectoriel des fonctions nulles sauf en un nombre fini de points.

### 2 Propriétés des familles génératrices

Proposition 14

- Soit $A$ et $B$ deux parties de $E$. Si $A$ est une partie génératrice de $E$ et si $A \subset B$, alors $B$ est une partie génératrice de $E$.

- Soit $\mathcal{G}$ et $\mathcal{G}'$ deux familles de vecteurs de $E$. Si $\mathcal{G}$ est génératrice de $E$ et si $\mathcal{G}$ est une sous-famille de $\mathcal{G}'$, alors $\mathcal{G}'$ engendre aussi $E$.

<!-- p. 16 -->
### Démonstration.

- On a $A \subset B \subset \operatorname{Vect} B$. Étant donné que $\operatorname{Vect} B$ est un sous-espace vectoriel de $E$ et que $\operatorname{Vect} A$ est le plus petit sous-espace vectoriel de $E$ contenant $A$, on en déduit que l'on a $E = \operatorname{Vect} A \subset \operatorname{Vect} B$. Ainsi $B$ est une partie génératrice de $E$.

- Conséquence du premier point puisque si l'on note $A$ (respectivement $B$ ) l'ensemble des vecteurs de la famille $\mathcal{G}$ (respectivement $\mathcal{G}'$ ), alors $\operatorname{Vect} \mathcal{G} = \operatorname{Vect} A$ et $\operatorname{Vect} \mathcal{G}' = \operatorname{Vect} B$.

Ex. 38. Comme la famille $(1, X, X^{2})$ est une famille génératrice de l'espace vectoriel $\mathbb{IK}_{2}[X]$, la sur-famille $(1, X, X^{2}, X^{2} - 3X + 1)$ est aussi une famille génératrice de $\mathbb{IK}_{2}[X]$.

Ex. 39. Dans le IR-espace vectoriel C, la partie $\{1,i,1+i\}$ est génératrice de C puisqu'elle contient $\{1,i\}$ qui est déjà génératrice.

Proposition 15

Soit G une famille génératrice de E et F une famille de vecteurs de E. Alors, la famille F est génératrice de E si, et seulement si, tout vecteur de G est combinaison linéaire de F.

Démonstration page 858

Principe de démonstration. Dans le sens non trivial, utiliser que $\operatorname{Vect}(\mathcal{G})$ est le plus petit sous-espace vectoriel contenant tous les vecteurs de G.

Ex. 40. Dans $IR^{3}$, posons $e_{1} = (1, 0, 0)$, $e_{2} = (0, 1, 0)$, $e_{3} = (0, 0, 1)$ puis :

$$
u_{1} = e_{2} + e_{3}, \qquad u_{2} = e_{1} + e_{3} \qquad \mathsf {e t} \qquad u_{3} = e_{1} + e_{2}.
$$

Montrons que la famille $\mathcal{F} = (u_{1}, u_{2}, u_{3})$ est génératrice de $\mathbb{R}^{3}$. La famille $\mathcal{G} = (e_{1}, e_{2}, e_{3})$ étant génératrice de $\mathbb{R}^{3}$, il suffit de montrer que chacun des vecteurs de $\mathcal{G}$ est combinaison linéaire de $\mathcal{F}$. C'est bien le cas, puisque l'on a :

$$
e_{1} = \frac {1}{2} (u_{2} + u_{3} - u_{1}), \qquad e_{2} = \frac {1}{2} (u_{1} + u_{3} - u_{2}) \qquad \mathsf {e t} \qquad e_{3} = \frac {1}{2} (u_{1} + u_{2} - u_{3}).
$$

Ex. 41. Si $j = e^{2i\pi/3}$, alors $\mathcal{F} = (1, j)$ engendre le IR-espace vectoriel $\mathbb{C}$. En effet :

- $\mathcal{F}$ est une famille de vecteurs de $\mathbb{C}$ ;

- les éléments de la famille génératrice $(1, i)$ sont combinaisons linéaires des vecteurs de $\mathcal{F}$ (c'est évident pour 1 et l'on a $i = \frac{2}{\sqrt{3}} \cdot j + \frac{1}{\sqrt{3}} \cdot 1$ ).

### 3 Familles et parties libres

Si G est une famille d'éléments de E, nous avons vu que tout vecteur de $\operatorname{Vect}(\mathcal{G})$ s'écrit comme une combinaison linéaire des éléments de G. Dans cette partie nous allons étudier dans quelle mesure la famille des coefficients intervenant dans une telle décomposition est unique.

<!-- p. 17 -->
### Familles libres finies

Définition 12

Soit $n \in \mathbb{N}$ et $(x_1, \ldots, x_n)$ une famille (finie) de vecteurs de $E$.

- On dit que la famille $(x_1, \ldots, x_n)$ est libre si:

$\forall (\lambda_1, \ldots, \lambda_n) \in \mathbb{K}^n \sum_{i=1}^{n} \lambda_i x_i = 0 \Longrightarrow (\forall i \in [1, n] \quad \lambda_i = 0)$.

- Dans le cas contraire, on dit que la famille $(x_1, \ldots, x_n)$ est liée.

Cela signifie alors qu'il existe une famille $(\lambda_1, \ldots, \lambda_n)$ de scalaires non tous nuls vérifiant $\sum_{i=1}^{n} \lambda_i x_i = 0$.

Terminologie Si la famille $(x_{1},\ldots,x_{n})$ est libre, on dit que les vecteurs $x_{1},\ldots,x_{n}$ sont linéairement indépendants. Si $(x_{1},\ldots,x_{n})$ est liée, on dit qu'ils sont linéairement dépendants.

### Remarques

- Dans le cas où $n = 0$, la condition de liberté est vérifiée : la famille vide est libre.

- Si $(x_{1},\ldots ,x_{n})$ est une famille libre (respectivement liée) de $E$, alors il en est de même pour tout $n$ -uplet obtenu en permutant les éléments.

Ex. 42. Dans $\mathbb{K}^3$, montrons que les vecteurs $e_1 = (1,0,0)$, $e_2 = (0,1,0)$ et $e_3 = (0,0,1)$ forment une famille libre. Soit $(\lambda_1,\lambda_2,\lambda_3)\in \mathbb{K}^3$ tel que $\lambda_1e_1 + \lambda_2e_2 + \lambda_3e_3 = 0$. On a alors $(\lambda_1,\lambda_2,\lambda_3) = (0,0,0)$ donc $\lambda_1 = \lambda_2 = \lambda_3 = 0$.

Ex. 43. Plus généralement, dans $\mathbb{K}^{n}$, où $n$ est un entier naturel non nul, les vecteurs :

$$
e_{1} = (1, 0, 0, \dots , 0), e_{2} = (0, 1, 0, \dots , 0), \dots , e_{n} = (0, 0, \dots , 0, 1)
$$

forment une famille libre.

Ex. 44. Dans le IR-espace vectoriel C, la famille $(1,i)$ est libre, puisque pour tout $(a,b)\in\mathbb{R}^{2}$ on a $a+ib=0\Longrightarrow a=b=0$.

Ex. 45. En revanche, dans le $\mathbb{C}$ -espace vectoriel $\mathbb{C}$, la famille $(1, i)$ est liée, puisque l'on a la relation $i \cdot 1 + (-1) \cdot i = 0$.

Ex. 46. Dans le IR-espace vectoriel C, la famille $(1,j)$ est libre. En effet, si $(a,b)\in\mathbb{R}^{2}$ vérifie $a+bj=0$, alors l'égalité des parties imaginaires donne b Im j=0 et donc b=0; il est alors immédiat que a=0.

Ex. 47. Dans $\mathbb{K}^3$, les vecteurs $x_1 = (-1,1,0)$, $x_2 = (0,-1,1)$ et $x_3 = (1,0-1)$ sont linéairement dépendants puisque l'on a $x_1 + x_2 + x_3 = 0$.

Ex. 48. Pour tout $n \in \mathbb{N}$, la famille $(1, X, \ldots, X^n)$ est une famille libre de $\mathbb{IK}_n[X]$ puisque si $\lambda_0, \ldots, \lambda_n$ sont des scalaires vérifiant $\sum_{p=0}^{n} \lambda_p X^p = 0$, alors ils sont tous nuls.

<!-- p. 18 -->
Ex. 49. La famille $(E_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$ est une famille libre de $\mathcal{M}_{n,p}(\mathbb{IK})$, puisqu'étant donné une famille de scalaires $(\lambda_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$, l'égalité $\sum_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}\lambda_{i,j}E_{i,j}=0$ implique immédiatement:

$$
\forall (i, j) \in [ [ 1, n ] ] \times [ [ 1, p ] ] \quad \lambda_{i, j} = 0.
$$

Remarque Toute famille $(x_{1},\ldots,x_{n})$ contenant le vecteur nul est liée : en effet, si $x_{j}=0$, alors, en posant $\lambda_{j}=1$ et $\lambda_{i}=0$ pour $i\neq j$, on a $\sum_{i=1}^{n}\lambda_{i}x_{i}=0$.

Exo 22.8

Exo 22.9

Point méthode Pour montrer qu'une famille finie est libre, on se donne une combinaison linéaire quelconque de ses éléments que l'on suppose nulle. Il faut alors prouver que tous les scalaires utilisés sont nuls.

### Cas particulier des familles à un vecteur

Une famille $(x)$ à un vecteur est libre si, et seulement si, $x \neq 0$. En effet :

- si $x = 0$, alors $1 \cdot x = 0$, et comme $1 \neq 0$, la famille $(x)$ est liée;

- si $x \neq 0$, alors pour $\lambda \in \mathbb{K}$, on a $\lambda x = 0 \Longrightarrow \lambda = 0$ (cf. page 833), et (x) est donc une famille libre.

### Cas particulier des familles à deux vecteurs

Définition 13

Deux vecteurs $x \in E$ et $y \in E$ sont dits proportionnels, ou colinéaires, si: $\exists\lambda\in\mathbb{K}\quad x=\lambda y\quad\text{ou}\quad y=\lambda x.$

Attention Pour traduire que deux vecteurs $x$ et $y$ sont colinéaires, on ne peut pas, a priori, simplement écrire $x = \lambda y$, avec $\lambda \in \mathbb{K}$. En effet, si $y$ est nul et que $x$ ne l'est pas, alors $x$ et $y$ sont colinéaires puisque $y = 0 \cdot x$, mais il est clair que l'on ne peut pas trouver de scalaire $\lambda$ tel que $x = \lambda y$.

Remarque En revanche, si $y$ est non nul, la colinéarité de $x$ et $y$ peut effectivement se traduire par l'existence de $\lambda \in \mathbb{K}$ tel que $x = \lambda y$. En effet, si l'on a $y = \mu x$ avec $\mu \in \mathbb{K}$, alors la non-nullité de $y$ implique que $\mu$ est non nul, ce qui permet d'écrire $x = \frac{1}{\mu} y$.

Proposition 16

Une famille de deux vecteurs $(x,y)$ est liée si, et seulement si, les vecteurs x et y sont colinéaires.

.Démonstration page 858.

Ex. 50. Dans $\mathbb{R}^3$, on considère $u = (1, -1, 3)$, $v = (2, -2, 6)$ et $w = (1, 1, 1)$.

- Il est évident que l'on a $v = 2u$. La famille $(u, v)$ est donc liée.

- En revanche, les vecteurs $u$ et $w$ ne sont pas colinéaires donc la famille $(u, w)$ est libre.

<!-- p. 19 -->
Attention Pour une famille de plus de trois vecteurs, le fait que les vecteurs soient deux à deux non colinéaires n'implique pas que la famille soit libre.

Ex. 51. Les vecteurs $u = (1,0)$, $v = (0,1)$ et $w = (1,1)$ de $\mathbb{R}^2$ sont deux à deux non colinéaires mais la famille $(u,v,w)$ est liée puisque $u + v - w = 0$.

### Propriétés des familles libres finies

### Proposition 17

Exo 22.10

- Toute sous-famille d'une famille finie libre est libre.

- Toute sur-famille d'une famille finie liée est liée.

Démonstration page 858

Principe de démonstration.

- Montrer que si $(x_{1},\ldots ,x_{n})$ est libre et $p\leqslant n$, alors $(x_{1},\ldots ,x_{p})$ est libre.

- Le second point découle du premier.

### Remarques

- On retrouve qu'une famille est liée dès qu'elle contient le vecteur nul, puisque la famille réduite au vecteur nul est liée.

- Une famille contenant deux vecteurs colinéaires (en particulier, deux vecteurs égaux) est liée puisque deux vecteurs colinéaires forment une famille liée.

### Proposition 18

Soit $n \in \mathbb{N}$, $(x_1, \ldots, x_n)$ une famille libre d'éléments de $E$ et $x$ un vecteur de $E$. Alors la famille $(x_1, \ldots, x_n, x)$ est liée si, et seulement si :

$$
x \in \operatorname{Vect} (x_{1}, \dots , x_{n}),
$$

c'est-à-dire si, et seulement si, x est combinaison linéaire de $x_{1},\ldots,x_{n}$.

-Démonstration page 859.

Principe de démonstration.

Si $\alpha x + \sum_{i=1}^{n} \lambda_i x_i = 0$ avec $\alpha$ non nul, alors $x = -\frac{1}{\alpha} \sum_{i=1}^{n} \lambda_i x_i$.

### Çorollaire 19

Une famille finie de polynômes non nuls (à coefficients dans $\mathbb{K}$ ) de degrés deux à deux distincts est libre.

Terminologie Une telle famille est dite échelonnée en degré.

Démonstration. Quitte à modifier l'ordre des éléments, on peut supposer qu'une telle famille s'écrit $(P_{0}, P_{1}, \ldots, P_{n})$ avec :

$$
0 \leqslant \deg P_{0} < \deg P_{1} < \dots < \deg P_{n}.
$$

On montre alors par récurrence que pour tout $k \in [0, n]$, la famille $(P_0, \ldots, P_k)$ est libre.

- Comme $P_{0} \neq 0$, la famille $(P_{0})$ est libre.

- Soit $k \in [[1, n]]$ tel que $(P_0, \ldots, P_{k-1})$ soit libre. Une considération élémentaire de degré prouve que $P_k \notin \text{Vect}(P_0, \ldots, P_{k-1})$. On déduit alors de la proposition précédente que la famille $(P_0, P_1, \ldots, P_k)$ est libre, ce qui achève la récurrence.

<!-- p. 20 -->
### Chapitre 22. Espaces vectoriels

Théorème 20 (Unicité de la décomposition)

Soit $n\in\mathbb{N}^{*}$ et $(x_{1},\ldots,x_{n})$ une famille libre d'éléments de $E$.

Pour tout $(\lambda_i)_{i\in [\![ 1,n]\! ]}\in \mathbb{K}^n$ et tout $(\mu_i)_{i\in [\![ 1,n]\! ]}\in \mathbb{K}^n$, on a:

$$
\Big (\sum_{i = 1}^{n} \lambda_{i} x_{i} = \sum_{i = 1}^{n} \mu_{i} x_{i} \Big) \Longrightarrow \big (\forall i \in [ [ 1, n ] ] \quad \lambda_{i} = \mu_{i} \big).
$$

Démonstration. Si $\left(\sum_{i=1}^{n}\lambda_{i}x_{i}=\sum_{i=1}^{n}\mu_{i}x_{i}\right)$ alors $\sum_{i=1}^{n}\left(\lambda_{i}-\mu_{i}\right)x_{i}=0$, ce qui, par liberté de la famille $(x_{1},\ldots,x_{n})$, implique $\forall i\in[[1,n]]\quad\lambda_{i}=\mu_{i}$.

### Familles libres quelconques

Définition 14

Une famille d'éléments de E est dite libre si toutes ses sous-familles finies sont libres. Elle est dite liée dans le cas contraire, c'est-à-dire si elle possède une sous-famille finie liée.

Remarque Il est immédiat de vérifier que la proposition 17 de la page précédente se généralise aux familles quelconques.

## L11 p. 21, lignes 1041-1135
- toute partie d'une partie libre de $E$ est une partie libre;

- toute partie de $E$ contenant une partie liée est liée.

Point méthode Pour montrer qu'une partie A est liée, il suffit de montrer qu'il existe un entier $n \in N^{*}$ et des éléments $a_{1}, \ldots, a_{n}$ de A deux à deux distincts tels que la famille $(a_{1}, \ldots, a_{n})$ soit liée.

### 4 Bases

### Définition

Soit $\mathcal{B} = (e_i)_{i\in I}$ une famille d'éléments de $E$. On a vu que :

- tout élément du sous-espace vectoriel $\operatorname{Vect}(\mathcal{B})$ s'écrit sous la forme d'une combinaison linéaire des $e_i$ ;

- si la famille $\mathcal{B}$ est libre, alors cette décomposition est unique.

Nous allons relier ces deux propriétés grâce à la notion de base.

### Définition 16

Une base de E est une famille libre et génératrice de E.

Remarque La famille vide est une base de $\{0\}$, puisqu'elle est libre et que le sous-espace vectoriel qu'elle engendre est $\{0\}$.

<!-- p. 22 -->
### Décomposition dans une base finie

Exo 22.11

Théorème 22 (Décomposition d'un vecteur dans une base finie) Soit $n \in \mathbb{N}^*$ et $(e_1, \ldots, e_n)$ une base de $E$. Alors, pour tout $x \in E$, il existe un unique $n$-uplet $(\lambda_1, \ldots, \lambda_n) \in \mathbb{K}^n$ tel que $x = \sum_{i=1}^{n} \lambda_i e_i$.

Démonstration. L'existence de la décomposition provient de ce que la famille $(e_{1},\ldots,e_{n})$ engendre E. L'unicité est conséquence du fait que cette famille est libre.

Définition 17

Avec les notations précédentes :

- la famille $(\lambda_i)_{1 \leqslant i \leqslant n}$ est appelée famille des coordonnées (ou composantes) de $x$ dans la base $(e_1, \ldots, e_n)$;

- pour tout $i \in [1, n]$, le scalaire $\lambda_i$ est appelé la $i$-ème coordonnée (ou composante) de $x$ dans la base $(e_1, \ldots, e_n)$.

Exo 22.12

Terminologie Lorsque, pour $x \in E$, on écrit l'égalité $x = \sum_{i=1}^{n} \lambda_i e_i$, on dit aussi que l'on décompose le vecteur x dans la base $(e_1, \ldots, e_n)$.

Ex. 54. La famille $\mathcal{B}=(e_{1},\ldots,e_{n})$ définie par :

$$
e_{1} = (1, 0, 0, \dots , 0), e_{2} = (0, 1, 0, \dots , 0), \dots , e_{n} = (0, 0, \dots , 0, 1)
$$

est une base de $\mathbb{K}^{n}$ appelée base canonique de $\mathbb{K}^{n}$. L'égalité :

$$
(x_{1}, \dots , x_{n}) = \sum_{i = 1}^{n} x_{i} e_{i}
$$

montre que les coordonnées du vecteur $x = (x_{1}, \ldots, x_{n})$ dans cette base canonique B sont les coefficients du n-uplet $(x_{1}, \ldots, x_{n})$.

Ex. 55. La famille $(1, X, \ldots, X^n)$ est une base de $\mathbb{IK}_n[X]$ appelée base canonique de $\mathbb{IK}_n[X]$. Ici aussi, les coordonnées dans cette base d'un polynôme de $\mathbb{IK}_n[X]$ sont les coefficients de ce polynôme.

Ex. 56. La famille des matrices élémentaires $(E_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$ est une base de $\mathcal{M}_{n,p}(\mathbb{IK})$, appelée base canonique de $\mathcal{M}_{n,p}(\mathbb{IK})$.

Ex. 57. La famille $(1, i)$ est une base du IR-espace vectoriel C, puisqu'elle est libre et qu'elle est génératrice de C comme on l'a vu précédemment. Les coordonnées d'un nombre complexe dans la base $(1, i)$ sont ses parties réelle et imaginaire.

Ex. 58. Soit $n \in \mathbb{N}^{*}$ et $x_{1}, \ldots, x_{n}$ des scalaires deux à deux distincts. Montrons que la famille $(L_{1}, \ldots, L_{n})$ des polynômes de Lagrange (cf. page 751) est une base de $\mathbb{IK}_{n-1}[X]$.

- Liberté. Soit $(\lambda_1, \ldots, \lambda_n) \in \mathbb{K}^n$ tel que $\sum_{k=1}^{n} \lambda_k L_k = 0$. Alors, pour tout $i \in [1, n]$, on a :

$$
0 = \sum_{k = 1}^{n} \lambda_{k} L_{k} (x_{i}) = \lambda_{i}
$$

donc la famille $(L_{1},\ldots,L_{n})$ est libre.

<!-- p. 23 -->
- Caractère générateur. Soit $P \in \mathbb{IK}_{n-1}[X]$. D'après le théorème d'interpolation, le polynôme $\tilde{P} = \sum_{k=1}^{n} P(x_k)L_k$ est l'unique polynôme de $\mathbb{IK}_{n-1}[X]$ tel que

$$
\forall i \in [ [ 1, n ] ] \quad \tilde {P} (x_{i}) = P (x_{i}).
$$

On en déduit que $P = \tilde{P}$ et par conséquent $P$ est une combinaison linéaire de $(L_1, \ldots, L_n)$. De plus, pour tout $k \in [1, n]$, on a $\deg(L_k) = n - 1$ donc $L_k \in \mathbb{IK}_{n-1}[X]$. On en déduit que la famille $(L_1, \ldots, L_n)$ est génératrice de $\mathbb{IK}_{n-1}[X]$.

Finalement, on a montré que $(L_1, \ldots, L_n)$ est une base de $\mathbb{IK}_{n-1}[X]$ et la famille des coordonnées dans cette base d'un polynôme $P$ de $\mathbb{IK}_{n-1}[X]$ est $(P(x_1), \ldots, P(x_n))$.

### Décomposition dans une base quelconque

Dans le cas d'une famille quelconque, on peut énoncer le théorème de décomposition (analogue au théorème 22 de la page ci-contre) à l'aide de familles à support fini.

Théorème 23 (Décomposition dans une base quelconque)

## L11 p. 28, lignes 1404-1479
Ainsi $F$ est un sous-espace vectoriel de $E$.

- De plus, pour tout $a \in A$, on peut écrire $a = 1 \cdot a$ donc $A \subset F$.

- Enfin, soit $G$ un sous-espace vectoriel de $E$ contenant $A$. Puisque $G$ est stable par combinaison linéaire, on a immédiatement $F \subset G$.

Ainsi, F est bien le plus petit sous-espace vectoriel de E contenant tous les éléments de A, c'est-à-dire le sous-espace vectoriel Vect A.

### Proposition 15

- Supposons la famille $\mathcal{F}$ génératrice de $E$. Tout vecteur de $E$ est alors combinaison linéaire de $\mathcal{F}$, et a fortiori tout vecteur de $\mathcal{G}$.

- Réciproquement, supposons que tout vecteur de $\mathcal{G}$ est combinaison linéaire de $\mathcal{F}$. Ainsi tout vecteur de $\mathcal{G}$ appartient à $\operatorname{Vect}(\mathcal{F})$ donc $\operatorname{Vect}(\mathcal{G}) \subset \operatorname{Vect}(\mathcal{F})$ puisque $\operatorname{Vect}(\mathcal{G})$ est le plus petit sous-espace contenant tous les vecteurs de $\mathcal{G}$. Comme on a $\operatorname{Vect}(\mathcal{G}) = E$, on en déduit $E \subset \operatorname{Vect}(\mathcal{F})$ et ainsi $E = \operatorname{Vect}(\mathcal{F})$.

Proposition 16 Supposons d'abord les vecteurs x et y colinéaires.

- Si y = 0 alors la famille $(x, y)$ est liée.

- Sinon, d'après la remarque précédente, il existe $\lambda \in \mathbb{K}$ tel que $x = \lambda y$ et l'on a $1x - \lambda y = 0$ donc la famille $(x, y)$ est liée.

Réciproquement, si la famille $(x,y)$ est liée, alors il existe deux scalaires $\alpha$ et $\beta$, non tous deux nuls, tels que $\alpha x + \beta y = 0$.

- Si $\alpha \neq 0$, alors on a $x = (-\beta/\alpha)y$.

- Sinon, on a $\beta \neq 0$ et alors $y = (-\alpha/\beta)x$.

Donc les vecteurs x et y sont colinéaires.

### Proposition 17

- L'énoncé est trivial dans le cas de la famille vide.

Soit $n \in \mathbb{N}^*$ et $(x_1, \ldots, x_n)$ une famille libre d'éléments de $E$. On se donne alors une sous-famille de $(x_1, \ldots, x_n)$. S'il s'agit de la famille vide alors elle est libre. Sinon, puisque la liberté d'un $n$ -uplet ne dépend pas de l'ordre de ses éléments, on peut supposer que la sous-famille qui nous intéresse est $(x_1, \ldots, x_p)$ avec $p \in [1, n]$.

Soit $(\lambda_{1},\ldots,\lambda_{p})\in\mathbb{K}^{p}$ une famille telle que $\sum_{i=1}^{p}\lambda_{i}x_{i}=0$.

Pour tout $i \in [[p + 1, n]]$, posons $\lambda_i = 0$. On obtient alors $\sum_{i=1}^{n} \lambda_i x_i = 0$.

Puisque $(x_{1},\ldots ,x_{n})$ est libre, on en déduit que pour tout $i\in [1,n]$, et en particulier pour tout $i\in [[1,p]]$, on a $\lambda_{i} = 0$. Par suite, $(x_{1},\ldots ,x_{p})$ est libre.

- Le second point est la contraposée du premier.

<!-- p. 29 -->
### Proposition 18

- Supposons que $x$ soit combinaison linéaire des vecteurs $x_1, \ldots, x_n$. Il existe alors des scalaires $\lambda_1, \ldots, \lambda_n$ tels que $x = \sum_{i=1}^{n} \lambda_i x_i$. On a alors $1x + \sum_{i=1}^{n} (-\lambda_i)x_i = 0$ ; par suite, la famille $(x_1, \ldots, x_n, x)$ est liée.

- Supposons la famille $(x_{1},\ldots ,x_{n},x)$ liée.

Alors il existe des scalaires $\alpha$, $\lambda_1, \ldots, \lambda_n$ non tous nuls tels que :

$$
\alpha x + \sum_{i = 1}^{n} \lambda_{i} x_{i} = 0.
$$

\* Si $\alpha = 0$, alors on a $\sum_{i=1}^{n} \lambda_i x_i = 0$ avec les $\lambda_i$ non tous nuls, ce qui est impossible puisque

$$
(x_{1}, \dots , x_{n})
$$

\* Par suite, α est non nul et l'on peut alors écrire :

$$
x = -\sum_{i = 1}^{n} \frac {\lambda_{i}}{\alpha} x_{i},
$$

ce qui prouve $x \in \text{Vect}(x_{1}, \ldots, x_{n})$.

Lemme 25 Supposons que $a + F$ soit un sous-espace vectoriel. Alors il contient 0 et il existe alors $f \in F$ tel que $a + f = 0$ donc $a = -f$ ; on en déduit $a \in F$.

Réciproquement, supposons $a \in F$. Alors :

- tout $a + f$ avec $f \in F$ est élément de $F$ puisque $F$ est un sous-espace vectoriel;

- si $f \in F$, alors l'écriture $f = a + (f - a)$ montre que $f \in a + F$.
