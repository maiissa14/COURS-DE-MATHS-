# Partie III : lignes du tableau

| R100 | Équation linéaire dans les variables $x_1,\dots,x_p$ : $a_1x_1+\dots+a_px_p=b$ | définition | L7:p1,L7:p4 | III.A.1 | garder L7, coefficients réels ; aussi rationnels ou complexes (remarque L7:p5) |
| R101 | Une équation linéaire est implicite ; la résoudre, c'est la rendre explicite ; coefficients rationnels ou complexes possibles | remarque | L7:p4-5 | III.A.1 | garder L7 |
| R102 | $2x+3y=6$ est linéaire ; $2x+y^2=1$, $y=\sin(x)$, $x=\sqrt y$ ne le sont pas | exemple | L7:p1 | III.A.1 | garder L7 |
| R103 | Système linéaire de n équations à p inconnues, coefficients, second membre, inconnues ; écriture $\sum_j a_{i,j}x_j=b_i$ pour tout i | définition | L4:p11,L5:p11,L6:p1,L7:p5 | III.A.1 | mixte |
| R104 | Rangement par lignes et colonnes : premier indice = équation, second indice = inconnue | remarque | L6:p1,L7:p5 | III.A.1 | mixte |
| R105 | Système de 2 équations à 3 inconnues, lecture de n, p, des $a_{ij}$ et des $b_i$ | exemple | L7:p5 | III.A.1 | garder L7 |
| R106 | Solution d'un système : p-uplet vérifiant les n équations ; ensemble des solutions ; résoudre un système | définition | L4:p11,L5:p11,L6:p1,L7:p5 | III.A.2 | mixte |
| R107 | (−18, −6, 1) est solution du système, (7, 2, 0) ne l'est pas | exemple | L7:p5 | III.A.2 | garder L7 |
| R108 | Système compatible (au moins une solution), incompatible (aucune solution) | définition | L3:p6,L4:p11,L5:p11,L6:p1,L7:p6 | III.A.2 | mixte |
| R109 | Le système x+y = 1, x+y = 0 est incompatible | exemple | L3:p6 | III.A.2 | garder L3 |
| R110 | Système homogène (sans second membre), système homogène associé $(S_0)$ | définition | L3:p5,L4:p11,L5:p11,L6:p1,L7:p6 | III.A.2 | mixte |
| R111 | Un système homogène est toujours compatible (solution nulle ou triviale) ; cas 2×2 : deux droites passant par l'origine | remarque | L4:p11,L5:p11,L6:p1,L7:p6 | III.A.2 | mixte |
| R112 | Écriture matricielle AX = B ; matrice du système ; système homogène associé AX = 0 | proposition | L1:p2,L2:p12,L3:p5,L4:p11,L5:p11,L7:p3-4 | III.A.3 | mixte |
| R113 | Écriture matricielle d'un système 3×3 | exemple | L3:p5 | III.A.3 | garder L3 |
| R114 | Identification $\mathbb K^n=\mathcal M_{n,1}(\mathbb K)$ ; linéarité de $X\mapsto AX$ : $A(\lambda X+\mu Y)=\lambda AX+\mu AY$ | remarque | L3:p5 | III.A.3 | garder L3 |
| R115 | AX = B s'écrit $\sum_j x_jC_j=B$ ; le système est compatible si et seulement si B est combinaison linéaire des colonnes de A | propriété | L1:p2,L4:p12,L5:p12 | III.A.3 | mixte |
| R116 | L'ensemble $\mathcal S_0$ des solutions du système homogène contient 0 et est stable par somme et par multiplication par un scalaire | proposition | L6:p3 | III.B.1 | garder L6 |
| R117 | Un système homogène ayant plus d'inconnues que d'équations a une infinité de solutions | théorème | L7:p9 | III.B.1 | garder L7 |
| R118 | Système homogène de 4 équations à 5 inconnues, forme échelonnée réduite, variables libres $x_2$ et $x_5$ | exemple | L7:p9 | III.B.1 | garder L7 |
| R119 | Si un système homogène a une solution non nulle, alors il admet une infinité de solutions | propriété | L7:p6 | III.B.1 | garder L7 ; résultat laissé à démontrer, aucune preuve dans les sources |
| R120 | Structure de l'ensemble des solutions : si $X_0$ est solution de (S), $\mathcal S=X_0+\mathcal S_0$ | proposition + preuve | L3:p6,L4:p12,L5:p12,L6:p3 | III.B.2 | mixte ; preuve de L4 et L3 (identiques) ; ERREUR source L4:p12 et L5:p12 : X et $X_1$ sont dans $\mathcal M_{p,1}(\mathbb K)$, pas $\mathcal M_{n,1}(\mathbb K)$ |
| R121 | Si $\mathcal S$ est non vide, c'est le sous-espace affine passant par $X_0$ et dirigé par $\mathcal S_0$ | remarque | L4:p12 | III.B.2 | garder L4 ; ERREUR source L4:p12 : « dirigé par H » au lieu de $S_0$ |
| R122 | Notation $\mathrm{Vect}(X_1,\dots,X_r)$ : ensemble des combinaisons linéaires | définition | L3:p6 | III.B.3 | garder L3 ; ERREUR source L3:p6 : « combinaisons linéaires de $X_1,\dots,X_n$ » au lieu de $X_1,\dots,X_r$ |
| R123 | L'ensemble des solutions d'un système doit toujours être écrit avec Vect : solution particulière + Vect des solutions homogènes | remarque | L3:p6 | III.B.3 | garder L3 |
| R124 | Ensembles de $\mathbb R^2$ et $\mathbb R^3$ écrits avec Vect, dans les deux sens (sept cas) | exemple | L3:p6 | III.B.3 | garder L3 |
| R125 | Système de 2 équations à 3 inconnues résolu, solution (1,0,0) + Vect((7,−3,1)) | exemple | L3:p6 | III.B.3 | garder L3 |
| R126 | Vect(u) : droite du plan ; Vect(u,v) et Vect(v,w) : plans de l'espace | figure | L3:p6 | III.B.3 | deux figures à extraire, L3:p6 |
| R127 | Un système linéaire a soit aucune solution, soit une unique solution, soit une infinité de solutions | théorème | L2:p12,L6:p3,L7:p2,L7:p6 | III.B.4 | mixte (sans preuve dans les sources ; L7 : deux solutions distinctes en donnent une infinité) |
| R128 | Systèmes équivalents : même ensemble de solutions | définition | L6:p1,L7:p5 | III.C.1 | mixte |
| R129 | Opérations élémentaires sur les lignes d'un système ; elles donnent un système équivalent | théorème + preuve | L3:p8,L4:p12,L4:p28,L5:p12,L5:p28,L6:p1,L7:p7 | III.C.1 | mixte ; preuve de L4 ; deuxième argument en L3 : chaque opération se défait |
| R130 | Remplacer $L_i$ par une combinaison linéaire de lignes, pourvu que $L_i$ figure dans la combinaison | remarque | L6:p4 | III.C.1 | garder L6 |
| R131 | Résolution d'un système 3×3 par opérations élémentaires, solution (2, 4, −1) | exemple | L7:p7-8 | III.C.1 | garder L7 |
| R132 | Système triangulaire supérieur (inférieur) ; un système est triangulaire si sa matrice l'est | définition | L3:p15,L6:p2 | III.C.2 | mixte |
| R133 | Un système triangulaire de n équations à n inconnues a une unique solution si et seulement si ses coefficients diagonaux sont tous non nuls | théorème | L6:p2 | III.C.2 | garder L6 ; ERREUR source L6:p2 : « $(T)$ » au lieu de $(S)$ |
| R134 | Résoudre un système triangulaire par remontée | méthode | L6:p4 | III.C.2 | garder L6 (coefficients diagonaux non nuls) |
| R135 | Système échelonné : pivots $a_{1,1},\dots,a_{r,r}$ (L6) ou nombre de zéros strictement croissant (L7) | définition | L6:p2,L7:p6 | III.C.3 | contradiction C4 : garder les deux définitions, la définition de L6 est plus restrictive |
| R136 | Système échelonné réduit | définition | L7:p6 | III.C.3 | garder L7 |
| R137 | Pivots, inconnues principales, variables auxiliaires (paramètres), équations principales et auxiliaires, rang r du système | définition | L6:p2 | III.C.3 | garder L6 ; ERREUR source L6:p2 : « rang du système (E) » au lieu de (S) |
| R138 | Système échelonné de rang r : compatible si et seulement si les n−r équations auxiliaires sont vérifiées ; dans ce cas unique solution ssi r = p, infinité ssi r < p | théorème | L6:p2 | III.C.3 | garder L6 |
| R139 | Résoudre un système échelonné : équations auxiliaires, puis cas r = p et r < p, remontée | méthode | L6:p5 | III.C.3 | garder L6 |
| R140 | Trois systèmes échelonnés dans $\mathbb R^4$ : incompatible, unique solution, une variable libre | exemple | L6:p5 | III.C.3 | garder L6 |
| R141 | Système échelonné non réduit, système non échelonné | exemple | L7:p6 | III.C.3 | garder L7 |
| R142 | Système échelonné réduit de 3 équations à 4 inconnues et ses solutions | exemple | L7:p7 | III.C.3 | garder L7 |
| R143 | Tout système linéaire est équivalent à un système échelonné (algorithme du pivot de Gauss) | théorème | L6:p3 | III.C.4 | garder L6 ; au sens de L6, des échanges d'inconnues peuvent être nécessaires (voir C4) |
| R144 | Algorithme du pivot de Gauss : choix du pivot, échange, élimination, itération sur le sous-système, forme échelonnée | méthode | L3:p8,L4:p12-14,L5:p12-14,L6:p6,L7:p8 | III.C.4 | mixte (cadre général de L4, cas « tous les coefficients de $x_1$ nuls » compris ; étapes de L3 et L6) ; ERREUR source L4:p14 et L5:p14 : $(x_2,\dots,x_p)$ solution de $(\hat S)$, pas de (S) ; ERREUR source L6:p6 : indice $a_{i_1}^{(1)}$ au lieu de $a_{i,1}^{(1)}$ |
| R145 | Remontée et passage à la forme échelonnée réduite : annuler les coefficients au-dessus des pivots, du bas vers le haut | méthode | L3:p8,L7:p8-9 | III.C.4 | mixte |
| R146 | En pratique : privilégier un pivot égal à 1, ne permuter les inconnues que si c'est indispensable, encadrer les pivots, supprimer les lignes nulles, s'arrêter dès une équation auxiliaire incompatible | remarque | L3:p8,L6:p6 | III.C.4 | mixte |
| R147 | Il peut être plus efficace de ne pas suivre scrupuleusement le pivot, en raisonnant éventuellement par analyse-synthèse | remarque | L4:p14,L5:p14 | III.C.4 | garder L4 sans le renvoi à l'exercice 19.1 (énoncé absent des sources) |
| R148 | Système figuré par des points au cours de l'algorithme : départ, pivot, élimination, sous-système, forme échelonnée, remontée | figure | L3:p8 | III.C.4 | six figures à extraire, L3:p8 |
| R149 | Résoudre un système linéaire quelconque : échelonner puis résoudre le système échelonné | méthode | L6:p7 | III.C.4 | garder L6 |
| R150 | Système de 3 équations à 4 inconnues, solutions (3,0,−1,0) + Vect((−2,0,1,1)) | exemple | L3:p9 | III.C.4 | garder L3 |
| R151 | Système de 4 équations à 4 inconnues, solutions à deux paramètres | exemple | L3:p9 | III.C.4 | garder L3 |
| R152 | Système de 4 équations à 3 inconnues, unique solution (1,3,1) | exemple | L6:p7 | III.C.4 | garder L6 |
| R153 | Système de 3 équations à 4 inconnues : forme échelonnée, réduite, solutions avec $x_4$ libre | exemple | L7:p8-9 | III.C.4 | garder L7 ; ERREUR source L7:p8 : signe manquant dans « $x_1-2x_2\ 2x_4=-8$ », lire $x_1-2x_2+2x_4=-8$ |
| R154 | Résolution par substitution : exprimer une inconnue, remplacer dans les autres équations | méthode | L6:p4,L7:p2 | III.C.5 | mixte ; contradiction C5 : réservée aux systèmes très simples (L6), déconseillée (L3) |
| R155 | Ne pas résoudre les systèmes linéaires par substitution mais par l'algorithme du pivot | mise en garde | L3:p8 | III.C.5 | contradiction C5 avec R154 |
| R156 | Système 2×2 résolu par substitution, solution (3/25, 8/25) | exemple | L7:p2 | III.C.5 | garder L7 |
| R157 | Résoudre un système à second membre paramétré : échelonner puis discuter les équations de compatibilité | méthode | L6:p7 | III.C.6 | garder L6 |
| R158 | Système 3×3 de second membre (a,b,c), discussion sur −2a−5b+c | exemple | L6:p8 | III.C.6 | garder L6 |
| R159 | Résoudre un système à coefficients paramétrés : triangulariser, puis discuter l'annulation des coefficients diagonaux, le plus tard possible | méthode | L6:p8 | III.C.6 | garder L6 |
| R160 | Système homogène 3×3 de paramètre m, cas m = −1, m ∈ {−3, 0}, autres valeurs | exemple | L6:p8-9 | III.C.6 | garder L6 ; ERREUR source L6:p9 : « $L_1\leftrightarrow L_1$ » au lieu de $L_1\leftrightarrow L_3$ |
| R161 | Droite du plan : équation $ax+by+c=0$, (a,b) ≠ (0,0), vecteur normal (a,b) | propriété + preuve | L3:p6-7,L7:p1 | III.D.1 | mixte ; preuve de L3 par le produit scalaire |
| R162 | La droite de vecteur normal (a,b) est dirigée par (−b,a) | propriété | L3:p7 | III.D.1 | garder L3 |
| R163 | Vecteurs orthogonaux (a,b) et (−b,a) dans un repère | figure | L3:p7 | III.D.1 | figure à extraire, L3:p7 |
| R164 | Intersection de deux droites et système 2×2 : une droite, l'ensemble vide ou un point | propriété | L3:p7,L7:p1-2 | III.D.1 | mixte ; préciser (a,b) ≠ (0,0) et (a',b') ≠ (0,0), parallèles non confondues pour le cas vide |
| R165 | Deux droites sécantes, parallèles distinctes, confondues | figure | L7:p2 | III.D.1 | trois figures à extraire, L7:p2 |
| R166 | Plan de l'espace : équation $ax+by+cz+d=0$, (a,b,c) ≠ (0,0,0), vecteur normal (a,b,c) | propriété | L3:p7,L7:p2 | III.D.2 | mixte |
| R167 | Intersection de deux plans et système de 2 équations à 3 inconnues : un plan, l'ensemble vide ou une droite ; jamais une unique solution | propriété | L3:p7,L7:p2-3 | III.D.2 | mixte |
| R168 | Avec un troisième plan, l'intersection peut être un point | remarque | L3:p7,L7:p3 | III.D.2 | mixte |
| R169 | Intersection de deux plans : droite passant par (−1,3,0) dirigée par (1,−1,1) | exemple | L3:p7 | III.D.2 | garder L3 |
| R170 | Droite passant par A dirigée par u, graduée par λ | figure | L3:p7 | III.D.2 | figure à extraire, L3:p7 (accompagne l'exemple R169) |
| R171 | Trois systèmes de 2 équations à 3 inconnues : plans parallèles, confondus, sécants | exemple | L7:p2-3 | III.D.2 | garder L7 |
| R172 | Droite du plan, droite de l'espace, plan de l'espace : définition par un point et des vecteurs directeurs, systèmes d'équations paramétriques | définition | L6:p10 | III.D.3 | garder L6 |
| R173 | Passer des équations paramétriques aux équations cartésiennes : échelonner en les paramètres, lire les équations de compatibilité | méthode | L6:p10 | III.D.3 | garder L6 |
| R174 | Plan passant par trois points A, B, C : équation x+y−3z+2 = 0 | exemple | L6:p10-11 | III.D.3 | garder L6 |
| R175 | Déterminer l'intersection de deux plans : rang 2, droite ; sinon vide ou plan commun | méthode | L6:p11 | III.D.4 | garder L6 |
| R176 | Intersection des plans x+y−3z+2 = 0 et x−3y+z−4 = 0 : droite, point et vecteur directeur | exemple | L6:p11 | III.D.4 | garder L6 ; la source réutilise la lettre A pour un autre point que celui de R174 |
| R177 | Déterminer l'intersection d'une droite et d'un plan : rang 3, point ; sinon vide ou la droite | méthode | L6:p11 | III.D.4 | garder L6 |

# Passages sources

## L1 p. 2
**Théorème 12.2. — Propriétés du produit de matrices.** Soit $A,B,C$ des matrices à coefficients dans $\mathbb{K}$. Pourvu que les produits et sommes ci-dessous soient bien définis, on a :
- $A\times(B\times C)=(A\times B)\times C$
- $A\times(B+C)=A\times B+A\times C$
- $(A+B)\times C=A\times C+B\times C$
- $\lambda(A\times B)=(\lambda A)\times B=A\times(\lambda B)$
- Si $A\in\mathcal{M}_{n,p}$ alors $I_n\times A=A\times I_p=A$
- $A\times O=O$ et $O\times A=O$

**Attention !** même lorsque ces produits sont définis, on n'a pas en général que $A\times B=B\times A$.

**Définition :** Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$, on définit, la :
- **transposée** de $A$, notée $A^T\in\mathcal{M}_{p,n}(\mathbb{K})$ par $\forall(i,j)\in[\![1,p]\!]\times[\![1,n]\!]$, $(A^T)_{i,j}=a_{j,i}$.

**Proposition 12.3. — Propriétés de la transposition.** Soit $A,B$ des matrices à coefficients dans $\mathbb{K}$, $\lambda,\mu$ des scalaires. Pourvu que les produits et sommes ci-dessous soient bien définis, on a :
- $(\lambda A+\mu B)^T=\lambda A^T+\mu B^T$
- $(A\times B)^T=B^T\times A^T$

## Matrices et systèmes d'équations linéaires

**Proposition 12.4. — Écriture matricielle des systèmes d'équations linéaires.** Considérons le système de $n$ équations linéaires à $p$ inconnues $(S)$ ci-dessous. On note $A=(a_{i,j})\in\mathcal{M}_{n,p}(\mathbb{K})$ la matrice des coefficients et $B=(b_i)\in\mathcal{M}_{n,1}(\mathbb{K})$ la matrice colonne second membre. On a alors l'écriture matricielle :
$$(S)\ \begin{cases}\begin{aligned}a_{1,1}x_1+a_{1,2}x_2+\cdots+a_{1,p}x_p&=b_1\\a_{2,1}x_1+a_{2,2}x_2+\cdots+a_{2,p}x_p&=b_2\\&\ \,\vdots\\a_{n,1}x_1+a_{n,2}x_2+\cdots+a_{n,p}x_p&=b_n\end{aligned}\end{cases}\iff A\times X=B$$

**Remarque :** le système $(S)$ $AX=B$ est compatible si et seulement si la matrice colonne $B$ est combinaison linéaire des colonnes de $A$.

**Définition :** Soit $(i,j)\in[\![1,n]\!]^2$, $\lambda\in\mathbb{K}$. On définit les **matrices d'opérations élémentaires**.
- La **matrice de dilatation** $D_i^n(\lambda)$ s'obtient en multipliant la $i$-ième ligne de $I_n$ par $\lambda$.
- La **matrice de permutation** $P_{i,j}^n$ s'obtient en échangeant les $i$-ième et $j$-ième lignes de $I_n$.
- La **matrice de transvection** $T_{i,j}^n(\lambda)$ s'obtient en appliquant l'opération $L_i\leftarrow L_i+\lambda L_j$ à $I_n$.

Les opérations élémentaires sur les systèmes d'équations linéaires se traduisent matriciellement.

**Proposition 12.5.** Étant donné une matrice $A$, on peut agir sur ses lignes en multipliant $A$ à gauche par ces matrices d'opérations élémentaires. Plus précisément,
- L'opération $L_i\leftarrow\lambda L_i$ s'obtient en multipliant $A$ à gauche par $D_i^n(\lambda)$ ;
- L'opération $L_i\leftrightarrow L_j$ s'obtient en multipliant $A$ à gauche par $P_{i,j}^n$ ;
- L'opération $L_i\leftarrow L_i+\lambda L_j$ s'obtient en multipliant $A$ à gauche par $T_{i,j}^n(\lambda)$ ;

**Remarque :** de façon analogue, on peut agir sur les colonnes de $A$ en multipliant $A$ à droite par les matrices d'opérations élémentaires.

## L2 p. 12
puis
$$\left(\begin{array}{ccc|ccc}1&0&0&-\frac12&\frac12&\frac12\\0&1&0&\frac74&-\frac34&-\frac54\\0&0&1&-2&1&2\end{array}\right)\quad L_1\leftarrow L_1-2L_2-L_3$$
Ainsi l'inverse de $A$ est la matrice obtenue à droite et après avoir factorisé tous les coefficients par $\frac14$, on a obtenu :
$$A^{-1}=\frac14\begin{pmatrix}-2&2&2\\7&-3&-5\\-8&4&8\end{pmatrix}$$
Pour se rassurer sur ses calculs, on n'oublie pas de vérifier rapidement que $A\times A^{-1}=I$.

**Mini-exercices.**
1. Si possible calculer l'inverse des matrices : $\begin{pmatrix}3&1\\7&2\end{pmatrix}$, $\begin{pmatrix}2&-3\\-5&4\end{pmatrix}$, $\begin{pmatrix}0&2\\3&0\end{pmatrix}$, $\begin{pmatrix}\alpha+1&1\\2&\alpha\end{pmatrix}$.
2. Soit $A(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$. Calculer $A(\theta)^{-1}$.
3. Calculer l'inverse des matrices : $\begin{pmatrix}1&3&0\\2&1&-1\\-2&1&1\end{pmatrix}$, $\begin{pmatrix}2&-2&1\\3&0&5\\1&1&2\end{pmatrix}$, $\begin{pmatrix}1&0&1&0\\0&2&-2&0\\-1&2&0&1\\0&2&1&3\end{pmatrix}$, $\begin{pmatrix}2&1&1&1\\1&0&0&1\\0&1&-1&2\\0&1&1&0\end{pmatrix}$, $\begin{pmatrix}1&1&1&0&0\\0&1&2&0&0\\-1&1&2&0&0\\0&0&0&2&1\\0&0&0&5&3\end{pmatrix}$.

## 5. Inverse d'une matrice : systèmes linéaires et matrices élémentaires

### 5.1. Matrices et systèmes linéaires

Le système linéaire
$$\begin{cases}a_{11}x_1+a_{12}x_2+\dots+a_{1p}x_p=b_1\\a_{21}x_1+a_{22}x_2+\dots+a_{2p}x_p=b_2\\\qquad\dots\\a_{n1}x_1+a_{n2}x_2+\dots+a_{np}x_p=b_n\end{cases}$$
peut s'écrire sous forme matricielle :
$$\underbrace{\begin{pmatrix}a_{11}&\dots&a_{1p}\\a_{21}&\dots&a_{2p}\\\vdots&&\vdots\\a_{n1}&\dots&a_{np}\end{pmatrix}}_{A}\underbrace{\begin{pmatrix}x_1\\x_2\\\vdots\\x_p\end{pmatrix}}_{X}=\underbrace{\begin{pmatrix}b_1\\b_2\\\vdots\\b_n\end{pmatrix}}_{B}.$$
On appelle $A\in M_{n,p}(\mathbb{K})$ la matrice des coefficients du système. $B\in M_{n,1}(\mathbb{K})$ est le vecteur du second membre. Le vecteur $X\in M_{p,1}(\mathbb{K})$ est une solution du système si et seulement si
$$AX=B.$$
Nous savons que :

**Théorème 1.**
Un système d'équations linéaires n'a soit aucune solution, soit une seule solution, soit une infinité de solutions.

## L3 p. 5
**Démonstration** Supposons $A$ et $B$ triangulaires supérieures — le cas inférieur s'en déduit par transposition. Les matrices $\lambda A+\mu B$ et $AB$ sont triangulaires supérieures car pour tous $i,j\in[\![1,n]\!]$ pour lesquels $j<i$ :
$$(\lambda A+\mu B)_{ij}=\lambda\underbrace{a_{ij}}_{=0}+\mu\underbrace{b_{ij}}_{=0}=0\quad\text{et}\quad(AB)_{ij}=\sum_{k=1}^na_{ik}b_{kj}=\sum_{k=1}^{i-1}\underbrace{a_{ik}}_{=0}b_{kj}+\sum_{k=i}^na_{ik}\underbrace{b_{kj}}_{=0}=0.$$
Enfin, pour tout $i\in[\![1,n]\!]$, d'après le même calcul : $(AB)_{ii}=\sum_{k=1}^{i-1}\underbrace{a_{ik}}_{=0}b_{ki}+a_{ii}b_{ii}+\sum_{k=i+1}^na_{ik}\underbrace{b_{ki}}_{=0}=a_{ii}b_{ii}$. ∎

### 1.5 Trace d'une matrice carrée

La notion de *trace* paraît louche et anecdotique au premier abord, mais c'est en fait un outil intéressant, alors autant l'introduire tout de suite.

**Définition-théorème (Trace d'une matrice carrée)** Soit $A\in\mathcal M_n(\mathbb K)$. On appelle *trace de $A$* et on note $\mathrm{tr}(A)$ ou $\mathrm{Tr}(A)$ la somme des éléments diagonaux de $A$.
- (i) **Linéarité :** Pour tous $A,B\in\mathcal M_n(\mathbb K)$ et $\lambda,\mu\in\mathbb K$ : $\mathrm{tr}(\lambda A+\mu B)=\lambda\,\mathrm{tr}(A)+\mu\,\mathrm{tr}(B)$.
- (ii) **Effet sur un produit :** Pour tous $A\in\mathcal M_{n,p}(\mathbb K)$ et $B\in\mathcal M_{p,n}(\mathbb K)$ : $\mathrm{tr}(AB)=\mathrm{tr}(BA)$.

**Démonstration**
- (i) $\mathrm{tr}(\lambda A+\mu B)=\sum_{k=1}^n(\lambda a_{kk}+\mu b_{kk})=\lambda\sum_{k=1}^na_{kk}+\mu\sum_{k=1}^nb_{kk}=\lambda\,\mathrm{tr}(A)+\mu\,\mathrm{tr}(B)$.
- (ii) La matrice $AB$ est carrée de taille $n$ alors que $BA$ est carrée de taille $p$, mais ces matrices ont même trace car $\mathrm{tr}(AB)=\sum_{k=1}^n(AB)_{kk}=\sum_{k=1}^n\sum_{l=1}^pa_{kl}b_{lk}=\sum_{l=1}^p\sum_{k=1}^nb_{lk}a_{kl}=\sum_{l=1}^p(BA)_{ll}=\mathrm{tr}(BA)$. ∎

**Exemple** Une matrice de la forme $AB-BA$ avec $A,B\in\mathcal M_n(K)$ ne peut pas valoir $I_n$ car $\mathrm{tr}(AB-BA)=\mathrm{tr}(AB)-\mathrm{tr}(BA)=0$ alors que $\mathrm{tr}(I_n)=n$.

## 2 Systèmes linéaires

### 2.1 Écriture matricielle et interprétation géométrique

Tout système linéaire peut être écrit sous forme matricielle. Par exemple, pour tout $(x,y,z)\in\mathbb R^3$ :
$$\begin{cases}2x+y-3z=3\\5y+z=2\\9x+10y+2z=1\end{cases}\iff\begin{pmatrix}2&1&-3\\0&5&1\\9&10&2\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}3\\2\\1\end{pmatrix}.$$
Nous aurons désormais tendance à identifier toute famille de $n$ éléments de $\mathbb K$ à une colonne, i.e. à considérer que $\mathbb K^n=\mathcal M_{n,1}(\mathbb K)$. Plus généralement, pour tous $A\in\mathcal M_{n,p}(\mathbb K)$ et $B\in\mathbb K^n=\mathcal M_{n,1}(\mathbb K)$, le système linéaire :
$$\begin{cases}a_{11}x_1+a_{12}x_2+\cdots+a_{1p}x_p=b_1\\a_{21}x_1+a_{22}x_2+\cdots+a_{2p}x_p=b_2\\\quad\vdots\\a_{n1}x_1+a_{n2}x_2+\cdots+a_{np}x_p=b_n,\end{cases}$$
d'inconnue $X\in\mathbb K^p=\mathcal M_{p,1}(\mathbb K)$ peut être écrit matriciellement $AX=B$. On appelle $A$ la *matrice* du système et $B$ son *second membre*, et on dit que le système est *homogène* si $B=0$, i.e. si $b_1=\ldots=b_n=0$.

Pour toute matrice $A\in\mathcal M_{n,p}(\mathbb K)$, l'application $X\longmapsto AX$ de $\mathbb K^p=\mathcal M_{p,1}(\mathbb K)$ dans $\mathbb K^n=\mathcal M_{n,1}(\mathbb K)$ est *linéaire*, ce qui signifie que pour tous $X,Y\in\mathbb K^p$ et $\lambda,\mu\in\mathbb K$ : $A(\lambda X+\mu Y)=\lambda(AX)+\mu(AY)$. De la linéarité découle le résultat suivant, à la fois trivial et fondamental.

## L3 p. 6
**Théorème (Structure de l'ensemble des solutions d'un système linéaire)** Soient $A\in\mathcal M_{n,p}(\mathbb K)$ et $B\in\mathbb K^n$. On s'intéresse au système linéaire $AX=B$ d'inconnue $X\in\mathbb K^p$. Deux situations peuvent se présenter :
- soit ce système n'a pas de solution, on dit qu'il est *incompatible*,
- soit il en a, on dit qu'il est *compatible*. Les solutions obéissent dans ce cas au principe suivant :

Solution quelconque du système complet = Solution particulière du système complet + Solution quelconque du sytème HOMOGÈNE

**Démonstration** Dans le cas où le système étudié possède une solution $X_{\rm part}$, alors pour tout $X\in\mathbb K^p$ :
$$\begin{aligned}AX=B&\iff AX=AX_{\rm part}\iff A(X-X_{\rm part})=0\quad\text{par linéarité}\\&\iff X-X_{\rm part}\text{ est une solution du système HOMOGÈNE associé}\\&\iff X\text{ est la somme de la solution particulière }X_{\rm part}\\&\qquad\quad\text{et d'une solution du système HOMOGÈNE associé.}\end{aligned}$$ ∎

**Exemple** Le système linéaire $\begin{cases}x+y=1\\x+y=0\end{cases}$ d'inconnue $(x,y)\in\mathbb R^2$ est incompatible.

**Définition (Notation Vect)** Soient $X_1,\dots,X_r\in\mathbb K^n$. L'ensemble des combinaisons linéaires de $X_1,\dots,X_n$ est noté $\mathrm{Vect}(X_1,\dots,X_r)$. Concrètement : $\mathrm{Vect}(X_1,\dots,X_r)=\big\{\lambda_1X_1+\ldots+\lambda_rX_r\mid\lambda_1,\dots,\lambda_r\in\mathbb K\big\}$.

**Exemple** Dans $\mathbb R^2$ : $\mathrm{Vect}\big((2,3)\big)=\big\{(2x,3x)\mid x\in\mathbb R\big\}$ et $\mathrm{Vect}\big((1,0),(0,1)\big)=\big\{x(1,0)+y(0,1)\mid x,y\in\mathbb R\big\}=\big\{(x,y)\mid x,y\in\mathbb R\big\}=\mathbb R^2$.
Dans $\mathbb R^3$ : $\mathrm{Vect}\big((1,2,0),(1,0,1)\big)=\big\{x(1,2,0)+y(1,0,1)\mid x,y\in\mathbb R\big\}=\big\{(x+y,2x,y)\mid x,y\in\mathbb R\big\}$.
Raisonnons maintenant dans l'autre sens. Dans $\mathbb R^3$ :
$$\big\{(x+y-z,2x-y,x+3y+z)\mid x,y,z\in\mathbb R\big\}=\big\{x(1,2,1)+y(1,-1,3)+z(-1,0,1)\mid x,y,z\in\mathbb R\big\}=\mathrm{Vect}\big((1,2,1),(1,-1,3),(-1,0,1)\big).$$
Dans $\mathbb R^2$ : $\big\{(2x+y+2,y-x+1)\mid x,y\in\mathbb R\big\}=\big\{(2,1)+x(2,-1)+y(1,1)\mid x,y\in\mathbb R\big\}=(2,1)+\mathrm{Vect}\big((2,-1),(1,1)\big)$,
et enfin dans $\mathbb R^3$ : $\big\{(x+3,3x+7,2x+1)\mid x\in\mathbb R\big\}=\big\{(3,7,1)+x(1,3,2)\mid x\in\mathbb R\big\}=(3,7,1)+\mathrm{Vect}\big((1,3,2)\big)$.

L'ensemble des solutions d'un système linéaire doit toujours être écrit en termes de Vect.

**Exemple** Les solutions du système linéaire $\begin{cases}x+2y-z=1\\2x+5y+z=2\end{cases}$ d'inconnue $(x,y,z)\in\mathbb R^3$ sont tous les triplets $(7\lambda+1,-3\lambda,\lambda)$, $\lambda$ décrivant $\mathbb R$, dont l'ensemble est noté $\underbrace{(1,0,0)}_{\text{Solution particulière}}+\underbrace{\mathrm{Vect}\big((7,-3,1)\big)}_{\text{Ensemble des solutions de l'équation homogène}}$.

**Démonstration** Pour tout $(x,y,z)\in\mathbb R^3$ :
$$\begin{cases}x+2y-z=1\\2x+5y+z=2\end{cases}\iff\begin{cases}x+2y-z=1\\y+3z=0\quad L_2\leftarrow L_2-2L_1\end{cases}\iff\begin{cases}x=1+7z\\y=-3z.\end{cases}$$

Les Vect ont une interprétation géométrique très naturelle et deux exemples vaudront ici mieux qu'un long discours.
[FIGURE p.6 : dans un repère du plan, la droite en pointillés Vect(u), portée par le vecteur u issu de l'origine]
[FIGURE p.6 : dans l'espace, deux plans Vect(u,v) et Vect(v,w) avec les vecteurs u, v, w de même origine]

Intéressons-nous maintenant aux droites d'un plan quelconque muni d'un repère orthonormal $(O,\vec\imath,\vec\jmath)$. Quelques rappels s'imposent sans doute.

Dans le plan, toute droite possède une équation de la forme $ax+by+c=0$ avec $a,b,c\in\mathbb R$ et $(a,b)\ne(0,0)$.

## L3 p. 7
Le vecteur $\vec n$ de coordonnées $(a,b)$ est vecteur NORMAL d'une telle droite $\mathcal D$. En effet, si nous notons $A$ un point de $\mathcal D$ de coordonnées $(x_A,y_A)$, alors pour tout point $M$ de coordonnées $(x,y)$ :
$$\begin{aligned}M\in\mathcal D&\iff ax+by+c=0\overset{ax_A+by_A+c=0}{\iff}a(x-x_A)+b(y-y_A)=0\iff\begin{pmatrix}a\\b\end{pmatrix}\cdot\begin{pmatrix}x-x_A\\y-y_A\end{pmatrix}=0\\&\iff\vec n\cdot\overrightarrow{AM}=0\iff M\text{ appartient à la droite passant par }A\text{ orthogonale à }\vec n.\end{aligned}$$
La figure de droite illustre un petit principe important de géométrie analytique plane. Alors que la droite $\mathcal D$ est orthogonale au vecteur $\vec n$ de coordonnées $(a,b)$, elle est DIRIGÉE par le vecteur de coordonnées $(-b,a)$.
[FIGURE p.7 : repère (O, i, j) avec les vecteurs orthogonaux de coordonnées (a,b) et (−b,a), angle droit en O, projections en pointillés sur les axes]

Enfin, l'ensemble des solutions d'un système linéaire $\begin{cases}ax+by=c\\a'x+b'y=c'\end{cases}$ avec $(a,b)\ne(0,0)$ et $(a',b')\ne(0,0)$ est géométriquement l'intersection de deux droites $\mathcal D$ et $\mathcal D'$, i.e. :
- soit une droite si $\mathcal D=\mathcal D'$,
- soit l'ensemble vide si $\mathcal D$ et $\mathcal D'$ sont parallèles sans être confondues,
- soit un point sinon, i.e. si $\mathcal D$ et $\mathcal D'$ sont sécantes.

Le même travail peut être effectué avec les plans de l'espace si celui-ci est muni d'un repère orthonormal $(O,\vec\imath,\vec\jmath,\vec k)$.

Dans l'espace, tout plan possède une équation de la forme $ax+by+cz+d=0$ avec $a,b,c,d\in\mathbb R$ et $(a,b,c)\ne(0,0,0)$.

Le vecteur de coordonnées $(a,b,c)$ est vecteur NORMAL d'un tel plan pour une raison analogue à celle que nous avons vue pour les droites dans le plan.
Enfin, l'ensemble des solutions d'un système linéaire $\begin{cases}ax+by+cz=d\\a'x+b'y+c'z=d'\end{cases}$ avec $(a,b,c)\ne(0,0,0)$ et $(a',b',c')\ne(0,0,0)$ est géométriquement l'intersection de deux plans $\mathcal P$ et $\mathcal P'$, i.e. :
- soit un plan si $\mathcal P=\mathcal P'$,
- soit l'ensemble vide si $\mathcal P$ et $\mathcal P'$ sont parallèles sans être confondus,
- soit une droite sinon, i.e. si $\mathcal P$ et $\mathcal P'$ sont sécants.

Avec une troisième équation $a''x+b''y+c''z=d''$, une nouvelle possibilité apparaît, celle d'un point — intersection de trois plans en position générale.

**Exemple** L'ensemble des solutions du système linéaire $\begin{cases}x+2y+z=5\\3x+y-2z=0\end{cases}$ d'inconnue $(x,y,z)\in\mathbb R^3$ est l'ensemble $\underbrace{(-1,3,0)}_{\text{Solution particulière}}+\underbrace{\mathrm{Vect}\big((1,-1,1)\big)}_{\text{Ensemble des solutions de l'équation homogène}}$. Géométriquement, cet ensemble est la droite de l'espace passant par le point de coordonnées $(-1,3,0)$ et dirigée par le vecteur de coordonnées $(1,-1,1)$.

**Démonstration** Pour tout $(x,y,z)\in\mathbb R^3$ :
$$\begin{cases}x+2y+z=5\\3x+y-2z=0\end{cases}\iff\begin{cases}x+2y+z=5\\5y+5z=15\quad L_2\leftarrow3L_1-L_2\end{cases}$$
$$\iff\begin{cases}x+2y+z=5\\y+z=3\quad L_2\leftarrow\frac15L_2\end{cases}\iff\begin{cases}x=-1+z\\y=3-z.\end{cases}$$
Géométriquement, les solutions cherchées sont les points de l'espace de coordonnées $(\lambda-1,-\lambda+3,\lambda)$, $\lambda$ décrivant $\mathbb R$, dont l'ensemble est $(-1,3,0)+\mathrm{Vect}\big((1,-1,1)\big)$, i.e. la droite passant par $A$ dirigée par $\vec u$ si nous notons $A$ le point de coordonnées $(-1,3,0)$ et $\vec u$ le vecteur de coordonnées $(1,-1,1)$.
[FIGURE p.7 : droite passant par A dirigée par u, graduée avec les points correspondant à λ = −3/2, −1/2, 0 (point A), 1 (extrémité de u), 2]

## L3 p. 8
### 2.2 Opérations élémentaires et algorithme du pivot

**Définition-théorème (Opérations élémentaires sur les lignes)** Soient $i,j\in\mathbb N^*$ et $\lambda\in\mathbb K$. On appelle *opération élémentaire (sur les lignes* d'un système linéaire) les opérations suivantes :
- permutation des $i$ème et $j$ème lignes, notée $L_i\leftrightarrow L_j$,
- multiplication de la $i$ème ligne par $\lambda\ne0$, notée $L_i\leftarrow\lambda L_i$,
- addition de la $j$ème ligne multipliée par $\lambda$ à la $i$ème ligne (avec $i\ne j$), notée $L_i\leftarrow L_i+\lambda L_j$.

**Remarque fondamentale :** Transformer un système linéaire donné par des opérations élémentaires SUR LES LIGNES ne modifie pas l'ensemble de ses solutions.

Les opérations élémentaires préservent les équivalences, donc ne modifient pas l'ensemble des solutions d'un système linéaire, car on peut toujours les défaire. L'opération $L_1\leftrightarrow L_2$ se défait elle-même par exemple, l'opération $L_1\leftarrow2L_1$ est défaite par l'opération $L_1\leftarrow\dfrac12L_1$ et l'opération $L_2\leftarrow L_2+L_1$ par l'opération $L_2\leftarrow L_2-L_1$.

**Attention !** Pour résoudre un système linéaire, C'EN EST FINI DES SUBSTITUTIONS ! Plus jamais !

Nous résoudrons désormais tous nos systèmes linéaires au moyen d'un algorithme appelé l'*algorithme du pivot*. Vous ne l'aimerez peut-être pas trop au début — conservateurs que vous êtes — mais vous comprendrez vite à l'usage que les substitutions sont une mauvaise méthode de résolution.
Je présenterai l'algorithme sous forme figurée en partant d'un système quelconque :
[FIGURE p.8 : système figuré de 3 équations à 5 inconnues, chaque coefficient et second membre représenté par un point •]
Le nombre d'équations et le nombre d'inconnues n'ont pas d'importance, c'est le principe de l'algorithme qu'il faut comprendre et retenir. Chaque point • représente un coefficient du système, éventuellement 0. Nous allons faire disparaître progressivement ces coefficients en les annulant et obtenir finalement une nouvelle forme dite *échelonnée* du système étudié.

- **Étape 1 :** On choisit dans le système un coefficient non nul ✓ appelé *pivot* — bien sûr, si tous les coefficients sont nuls, le système est résolu ! S'il n'y est pas déjà, on peut toujours placer ce pivot en position $(1,1)$ en permutant deux équations et/ou deux inconnues. Le système initial devient :
  [FIGURE p.8 : à gauche le système avec le pivot ✓ en ligne 3, colonne 2 ; « devient : » à droite le même système avec ✓ en position (1,1), annoté « Le pivot »]
  après une éventuelle opération $L_i\leftrightarrow L_j$ et un éventuel échange d'inconnues. Dans la mesure du possible, privilégiez un coefficient de pivot de valeur 1, vos calculs ultérieurs s'en trouveront simplifiés.
- **Étape 2 :** Grâce au pivot, on annule par des opérations $L_i\leftarrow L_i+\lambda_iL_1$ tous les coefficients de la première colonne sous le pivot. Si une ligne nulle apparaît à cette étape, on la supprime sans ménagement. Résultat :
  [FIGURE p.8 : système avec ✓ en (1,1) et plus aucun coefficient sous lui dans la première colonne]
- **Reprise des étapes 1 et 2 :** On reprend les étapes 1 et 2 avec le sous-système obtenu par oubli de la ligne 1. Le système devient, puis :
  [FIGURE p.8 : trois systèmes successifs : sous-système des lignes 2 et 3 encadré avec un ✓ en ligne 3 ; « devient : » nouveau pivot en ligne 2, colonne 2 (« Le nouveau pivot ») ; « puis : » coefficient sous ce pivot annulé]
  et on recommence. Le résultat final est appelé une *forme échelonnée* du système :
  [FIGURE p.8 : forme échelonnée, pivots ✓ en (1,1), (2,2), (3,3)]
- **Remontée :** On annule à présent tous les coefficients situés au-dessus des symboles ✓. La méthode est la même que précédemment, on utilise les pivots et des opérations $L_i\leftarrow L_i+\lambda_iL_j$. Le système échelonné devient, puis :
  [FIGURE p.8 : trois systèmes successifs : forme échelonnée ; coefficients au-dessus du 3e pivot annulés ; puis coefficient au-dessus du 2e pivot annulé (restent les pivots et les colonnes 4, 5 et second membre)]
  Et c'est fini ! Sur l'exemple choisi, on peut exprimer les inconnues 1, 2 et 3 en fonction des inconnues 4 et 5, ce qui achève la résolution du système.

## L3 p. 9
**Exemple** Les solutions du système linéaire $\begin{cases}x-y+z+t=2\\2x-y+3z+t=3\\x-2y+3z-t=0\end{cases}$ d'inconnue $(x,y,z,t)\in\mathbb R^4$ sont tous les quadruplets $(3-2\lambda,0,-1+\lambda,\lambda)$, $\lambda$ décrivant $\mathbb R$, dont l'ensemble est $(3,0,-1,0)+\mathrm{Vect}\big((-2,0,1,1)\big)$.

**Démonstration** Pour tout $(x,y,z,t)\in\mathbb R^4$ :
$$\begin{cases}x-y+z+t=2\\2x-y+3z+t=3\\x-2y+3z-t=0\end{cases}\iff\begin{cases}x-y+z+t=2\\y+z-t=-1&L_2\leftarrow L_2-2L_1\\-y+2z-2t=-2&L_3\leftarrow L_3-L_1\end{cases}$$
$$\iff\begin{cases}x-y+z+t=2\\y+z-t=-1\\z-t=-1&L_3\leftarrow\frac13L_3+\frac13L_2\end{cases}\iff\begin{cases}x-y+2t=3&L_1\leftarrow L_1-L_3\\y=0&L_2\leftarrow L_2-L_3\\z-t=-1\end{cases}$$
$$\iff\begin{cases}x=3-2t\\y=0\\z=-1+t.\end{cases}$$

**Exemple** Les solutions du système $\begin{cases}x+2y+z+3t=1\\x+z+t=3\\y+t=-1\\x+y+z+2t=2\end{cases}$ d'inconnue $(x,y,z,t)\in\mathbb R^4$ sont tous les quadruplets $(3-\lambda-\mu,-1-\mu,\lambda,\mu)$, $\lambda$ et $\mu$ décrivant $\mathbb R$, dont l'ensemble est $(3,-1,0,0)+\mathrm{Vect}\big((-1,0,1,0),(-1,-1,0,1)\big)$.

**Démonstration** Pour tout $(x,y,z,t)\in\mathbb R^4$ :
$$\begin{cases}x+2y+z+3t=1\\x+z+t=3\\y+t=-1\\x+y+z+2t=2\end{cases}\iff\begin{cases}x+2y+z+3t=1\\y+t=-1&L_2\leftarrow\frac12L_1-\frac12L_2\\y+t=-1\\y+t=-1&L_4\leftarrow L_1-L_4\end{cases}$$
$$\iff\begin{cases}x+2y+z+3t=1\\y+t=-1\end{cases}\iff\begin{cases}x+z+t=3&L_1\leftarrow L_1-2L_2\\y+t=-1\end{cases}\iff\begin{cases}x=3-z-t\\y=-1-t.\end{cases}$$

## 3 Matrices inversibles

### 3.1 Motivation par les systèmes linéaires

Pour tous $a,b\in\mathbb R$, vous savez depuis le collège que : $\big\{x\in\mathbb R\mid ax=b\big\}=\begin{cases}\Big\{\dfrac ba\Big\}&\text{si }a\ne0\\\mathbb R&\text{si }a=b=0\\\varnothing&\text{si }a=0\text{ mais }b\ne0.\end{cases}$

Et au fond, la question principale est simple — peut-on diviser par $a$ ou pas ? La même question se pose dans ce chapitre car nous pouvons écrire tout système linéaire sous forme matricielle $AX=B$. Peut-on diviser par $A$ ou pas ? Dans $\mathbb R$, tout réel $x$ NON NUL possède un inverse $\dfrac1x$ défini par les relations $x\times\dfrac1x=\dfrac1x\times x=1$. Le monde des matrices offre plus de diversité.

**Définition-théorème (Matrice inversible, inverse, groupe linéaire)** Soit $A\in\mathcal M_n(\mathbb K)$. On dit que $A$ est *inversible* s'il existe une matrice $B\in\mathcal M_n(\mathbb K)$ pour laquelle $AB=BA=I_n$.
SI ELLE EXISTE, une telle matrice $B$ est unique, notée $A^{-1}$ et appelée l'*inverse de $A$*.
L'ensemble des matrices inversibles de $\mathcal M_n(\mathbb K)$ est noté $\mathrm{GL}_n(\mathbb K)$ et appelé le *groupe linéaire de dimension $n$ sur $\mathbb K$*.

**Démonstration** Si $B$ et $B'$ sont deux inverses de $A$, alors $B=BI_n=B(AB')=(BA)B'=I_nB'=B'$. ∎

## L3 p. 15
- Si $a_{11}$ est nul, la première colonne de $A$ est nulle, donc $A$ n'est pas inversible. Dans le cas contraire, l'opération $C_1\leftarrow\dfrac1{a_{11}}C_1$ transforme le coefficient $a_{11}$ en 1 et on peut annuler ensuite tous les coefficients de $A$ situés à droite de ce 1 grâce à des opérations élémentaires sur les colonnes en l'utilisant comme pivot. Les matrices $A$ et $I_n$ deviennent :
  $$A'=\begin{pmatrix}1&0&\cdots&0\\&a_{22}&\cdots&a_{2n}\\&&\ddots&\vdots\\&&&a_{nn}\end{pmatrix}\quad\text{et}\quad I_n'=\begin{pmatrix}\frac1{a_{11}}&\times&\cdots&\times\\&1&&\\&&\ddots&\\&&&1\end{pmatrix}.$$
- On continue. Si $a_{22}$ est nul, la deuxième colonne de $A'$ est nulle, donc $A'$ n'est pas inversible, donc $A$ ne l'est pas non plus. Dans le cas contraire, l'opération $C_2\leftarrow\dfrac1{a_{22}}C_2$ transforme le coefficient $a_{22}$ en 1 et on peut annuler ensuite tous les coefficients de $A'$ situés à droite de ce 1 grâce à des opérations élémentaires sur les colonnes en l'utilisant comme pivot. Les matrices $A'$ et $I_n'$ deviennent :
  $$\begin{pmatrix}1&0&0&\cdots&0\\&1&0&\cdots&0\\&&a_{33}&\cdots&a_{3n}\\&&&\ddots&\vdots\\&&&&a_{nn}\end{pmatrix}\quad\text{et}\quad\begin{pmatrix}\frac1{a_{11}}&\times&\times&\cdots&\times\\&\frac1{a_{22}}&\times&\cdots&\times\\&&1&&\\&&&\ddots&\\&&&&1\end{pmatrix}.$$
- Et ainsi de suite. Si l'un des coefficients diagonaux de $A$ est nul, cette démarche algorithmique montre que $A$ n'est pas inversible, et si au contraire tous sont non nuls, $A$ est inversible et son inverse $A^{-1}$ est une matrice triangulaire supérieure de coefficients diagonaux les inverses de ceux de $A$.

À présent, soit $B\in\mathcal M_n(\mathbb K)$ triangulaire inférieure. Ainsi, $B^\top$ est triangulaire supérieure, donc :
$$\begin{aligned}B\text{ est inversible}&\iff B^\top\text{ est inversible}\iff\text{Les coefficients diagonaux de }B^\top\text{ sont tous non nuls}\\&\iff\text{Les coefficients diagonaux de }B\text{ sont tous non nuls.}\end{aligned}$$
Finalement, si $B$ est inversible, $B^\top$ est triangulaire supérieure inversible, donc $(B^\top)^{-1}$ est triangulaire supérieure d'après le travail précédent, or $(B^\top)^{-1}=(B^{-1})^\top$, donc $B^{-1}$ est triangulaire inférieure. ∎

Un système linéaire est dit *triangulaire* si sa matrice l'est. Le théorème qui suit découle directement du précédent.

**Théorème (Système triangulaire à coefficients diagonaux non nuls)** Tout système triangulaire à coefficients diagonaux non nuls possède une et une seule solution.

## L4 p. 11
## II Systèmes linéaires
### 1 Définitions

On appelle **système linéaire** de $n$ équations à $p$ inconnues $x_1,\dots,x_p$ tout système du type :
$$(\mathcal S):\left\{\begin{aligned}a_{1,1}x_1+a_{1,2}x_2+\dots+a_{1,j}x_j+\dots+a_{1,p}x_p&=b_1\\&\ \,\vdots\\a_{i,1}x_1+a_{i,2}x_2+\dots+a_{i,j}x_j+\dots+a_{i,p}x_p&=b_i\\&\ \,\vdots\\a_{n,1}x_1+a_{n,2}x_2+\dots+a_{n,j}x_j+\dots+a_{n,p}x_p&=b_n\end{aligned}\right.$$
avec $(a_{i,j})_{\substack{1\leqslant i\leqslant n\\1\leqslant j\leqslant p}}$ une famille d'éléments de $\mathbb K$ et $(b_1,\dots,b_n)\in\mathbb K^n$.

- Les $a_{i,j}$ sont appelés **coefficients** du système.
- La $n$-liste $(b_1,\dots,b_n)$ est appelée **second membre** du système.
- On appelle **solution du système** toute $p$-liste $(x_1,\dots,x_p)\in\mathbb K^p$ vérifiant les $n$ équations de $(\mathcal S)$.
- Le système $(\mathcal S)$ est dit **compatible** s'il admet au moins une solution.
- Lorsque $b_1=\dots=b_n=0$ on dit que le système est **homogène**, ou que le système est **sans second membre**. Tout système homogène est compatible puisqu'il admet au moins la solution nulle, i.e. la $p$-liste $(0,0,\dots,0)$.
- Le système $(\mathcal S_0)$ obtenu en remplaçant tous les $b_i$ par 0 est appelé **système homogène associé** à $(\mathcal S)$.

Le système $(\mathcal S)$ s'écrit aussi :
$$\forall i\in[\![1,n]\!]\quad\sum_{j=1}^{p}a_{i,j}x_j=b_i.$$

### 2 Écriture matricielle d'un système linéaire

- Reprenons le système $(\mathcal S)$ précédemment introduit. Alors, en notant :
$$A=(a_{i,j})_{\substack{1\leqslant i\leqslant n\\1\leqslant j\leqslant p}},\quad X=\begin{pmatrix}x_1\\\vdots\\x_p\end{pmatrix}\quad\text{et}\quad B=\begin{pmatrix}b_1\\\vdots\\b_n\end{pmatrix},$$
la $p$-liste $(x_1,\dots,x_p)$ est solution de $(\mathcal S)$ si, et seulement si, $AX=B$.
- L'équation matricielle $AX=B$ s'appelle **écriture matricielle** du système $(\mathcal S)$.
- La matrice $A$ s'appelle la **matrice du système**.
- Avec ces notations, le système homogène associé a pour écriture matricielle $AX=0$.

## L4 p. 12
- En notant $C_1,\dots,C_p$ les colonnes de $A$, on a $AX=\sum_{j=1}^{p}x_jC_j$. Ainsi :
  - la $p$-liste $(x_1,\dots,x_p)$ est solution de $(\mathcal S)$ si, et seulement si, $\sum_{j=1}^{p}x_jC_j=B$ ;
  - le système $(\mathcal S)$ est compatible si, et seulement si, $B$ s'écrit comme combinaison linéaire des colonnes de $A$.

### 3 Structure de l'ensemble des solutions

**Proposition 11.** Considérons un système linéaire : $(\mathcal S):AX=B$.
En notant $S$ et $S_0$ les ensembles des solutions des systèmes $(\mathcal S)$ et $(\mathcal S_0)$ respectivement, alors, si $X_1$ est une solution de $(\mathcal S)$, on a :
$$S=\left\{X_1+H\mid H\in S_0\right\}\quad\text{que l'on note aussi}\quad S=X_1+S_0.$$

**Démonstration.** Il s'agit de prouver que si $X_1\in\mathcal M_{n,1}(\mathbb K)$ est une solution *particulière* de $(\mathcal S)$, alors, pour tout $X\in\mathcal M_{n,1}(\mathbb K)$, $X$ est solution de $(\mathcal S)$ si, et seulement si, $X-X_1$ est solution du système homogène $(\mathcal S_0)$ associé à $(\mathcal S)$. Pour $X\in\mathcal M_{n,1}(\mathbb K)$, on a :
$$\begin{aligned}X\text{ solution de }(\mathcal S)&\Longleftrightarrow AX=B\\&\Longleftrightarrow AX=AX_1\\&\Longleftrightarrow A(X-X_1)=0\Longleftrightarrow X-X_1\text{ solution de }(\mathcal S_0).\quad\square\end{aligned}$$

**Remarque** Avec les notations précédentes, lorsque l'ensemble solution $S$ est non vide, c'est le sous-espace affine passant par $X_1$ et dirigé par $H$.

### 4 Algorithme du pivot de Gauss

La méthode du **pivot de Gauss** a déjà été introduite et mise en œuvre sur des exemples de petits systèmes linéaires dans le chapitre 4 (page 119 et suivantes). Sans donner d'exemples concrets supplémentaires, nous présentons ici la méthode en toute généralité, pour des systèmes de taille $(n,p)$. Le principe est, par opérations élémentaires sur les lignes, de transformer le système $(\mathcal S)$ en un système plus simple à résoudre.
Commençons par énoncer le résultat qui valide la démarche d'effectuer des opérations élémentaires sur les lignes pour résoudre un système linéaire :

**Proposition 12.** Toute opération élémentaire sur les lignes d'un système linéaire le transforme en un système linéaire qui lui est équivalent.
(Démonstration page 728)

## L4 p. 13
**Présentation de la méthode du pivot de Gauss**
Considérons un système linéaire à $n$ équations et $p$ inconnues :
$$(\mathcal S):\left\{\begin{aligned}a_{1,1}x_1+a_{1,2}x_2+\dots+a_{1,j}x_j+\dots+a_{1,p}x_p&=b_1\\&\ \,\vdots\\a_{i,1}x_1+a_{i,2}x_2+\dots+a_{i,j}x_j+\dots+a_{i,p}x_p&=b_i\\&\ \,\vdots\\a_{n,1}x_1+a_{n,2}x_2+\dots+a_{n,j}x_j+\dots+a_{n,p}x_p&=b_n.\end{aligned}\right.$$
- Si tous les coefficients devant $x_1$ sont nuls, alors l'inconnue $x_1$ n'intervient pas dans l'écriture du système.
  On résout alors le système $(\widetilde{\mathcal S})$, qui a la même écriture que $(\mathcal S)$, mais que l'on voit comme un système à seulement $p-1$ inconnues qui sont $x_2,\dots,x_p$.
  Les solutions de $(\mathcal S)$ sont alors les $p$-listes :
  $$(x_1,x_2,\dots,x_p)\quad\text{avec}\quad x_1\in\mathbb K\ \text{ et }\ (x_2,\dots,x_p)\text{ solution de }(\widetilde{\mathcal S}).$$
- Si au moins l'un des coefficients devant $x_1$ est non nul, alors choisissons-en un, que l'on appelle **pivot**.
  - En notant $i_0$ l'indice de la ligne où se trouve le pivot choisi et en réalisant l'échange de lignes $L_{i_0}\leftrightarrow L_1$, on obtient un système équivalent à $(\mathcal S)$ où le pivot choisi est le coefficient devant $x_1$ à la première ligne :
  $$\left\{\begin{aligned}\boxed{\tilde a_{1,1}}\,x_1+\tilde a_{1,2}x_2+\dots+\tilde a_{1,p}x_p&=\tilde b_1\\\tilde a_{2,1}\,x_1+\dots\dots+\tilde a_{2,p}x_p&=\tilde b_2\\\vdots\qquad&\\\tilde a_{n,1}\,x_1+\dots\dots+\tilde a_{n,p}x_p&=\tilde b_n.\end{aligned}\right.$$
  - On utilise alors la première ligne pour éliminer l'inconnue $x_1$ dans les autres. Plus précisément, en réalisant les transvections suivantes (peu importe l'ordre) :
  $$\forall i\in[\![2,n]\!]\quad L_i\leftarrow L_i-\frac{\tilde a_{i,1}}{\tilde a_{1,1}}L_1,$$
  on obtient un système équivalent à $(\mathcal S)$ de la forme ci-dessous :
  $$\left\{\begin{aligned}\hat a_{1,1}x_1+\hat a_{1,2}x_2+\dots+\hat a_{1,p}x_p&=\hat b_1\\\hat a_{2,2}x_2+\dots+\hat a_{2,p}x_p&=\hat b_2\\\vdots\qquad&\\\hat a_{n,2}x_2+\dots+\hat a_{n,p}x_p&=\hat b_n.\end{aligned}\right.$$
  - Dans le système obtenu, on voit apparaître :
    - une équation linéaire : $(\mathcal E):\ \hat a_{1,1}x_1+\dots+\hat a_{1,p}x_p=\hat b_1$ ;

## L4 p. 14
- un système à $p-1$ inconnues formé par les $n-1$ dernières lignes :
  $$(\hat{\mathcal S}):\left\{\begin{aligned}\hat a_{2,2}x_2+\dots+\hat a_{2,p}x_p&=\hat b_2\\\vdots\qquad&\\\hat a_{n,2}x_2+\dots+\hat a_{n,p}x_p&=\hat b_n.\end{aligned}\right.$$
    La résolution du système $(\hat{\mathcal S})$ mène alors à la résolution du système $(\mathcal S)$. En effet, une $p$-liste $(x_1,\dots,x_p)$ est solution de $(\mathcal S)$ si, et seulement si, on a à la fois les deux propriétés suivantes :
    - $(x_2,\dots,x_p)$ est solution de $(\hat{\mathcal S})$ ;
    - $(x_1,\dots,x_p)$ est solution de $(\mathcal E)$.

    Plus précisément, comme $\hat a_{1,1}$ est non nul, à chaque solution $(x_2,\dots,x_p)$ de $(\hat{\mathcal S})$ correspond une unique solution de $(\mathcal S)$ qui est la $p$-liste suivante :
  $$\left(\frac{1}{\hat a_{1,1}}\left(\hat b_1-\hat a_{1,2}x_2-\dots-\hat a_{1,p}x_p\right),\ x_2,\dots,\ x_p\right).\qquad(*)$$
    L'ensemble des solutions de $(\mathcal S)$ est donc l'ensemble des $p$-listes de la forme $(*)$, avec $(x_2,\dots,x_p)$ solution de $(\mathcal S)$.
  - Il s'agit désormais de résoudre le système $(\hat{\mathcal S})$ : pour ce faire, on peut itérer le processus précédent.

**Remarque** Dans certains cas, il peut s'avérer plus efficace de ne pas suivre scrupuleusement la méthode du pivot de Gauss lors de la résolution d'un système linéaire, en raisonnant éventuellement par analyse-synthèse. C'est le cas dans l'exercice 19.1 de la page 732. [marge : Exo 19.1]

## III Anneau des matrices carrées
### 1 Structure d'anneau non commutatif

L'addition des matrices est une loi de composition interne sur $\mathcal M_{n,p}(\mathbb K)$, donc *a fortiori* sur $\mathcal M_n(\mathbb K)$. D'autre part, si $A$ et $B$ appartiennent à $\mathcal M_n(\mathbb K)$, alors leur produit $AB$ également. Ainsi, le produit matriciel, noté $\times$ dans ce qui suit, est une seconde loi de composition interne sur $\mathcal M_n(\mathbb K)$.

**Définition 11.** Dans $\mathcal M_n(\mathbb K)$, on appelle **matrice identité**, et l'on note $I_n$, la matrice :
$$I_n=\begin{pmatrix}1&&(0)\\&\ddots&\\(0)&&1\end{pmatrix}.$$

## L4 p. 28
- Soit $(i,j)\in[\![1,n]\!]^2$ tel que $i\neq j$. On a :
$$\begin{aligned}P_{i,j}A&=(I_n-E_{i,i}-E_{j,j}+E_{i,j}+E_{j,i})A\\&=A-E_{i,i}A-E_{j,j}A+E_{i,j}A+E_{j,i}A.\end{aligned}$$
  - Pour $k\in[\![1,n]\!]\setminus\{i,j\}$, les $k$-ièmes lignes des matrices $E_{i,i}A$, $E_{j,j}A$, $E_{i,j}A$ et $E_{j,i}A$ sont nulles ; par conséquent, la $k$-ième ligne de $P_{i,j}A$ vaut $L_k$ ;
  - les $i$-èmes lignes des matrices $E_{j,j}A$ et $E_{j,i}A$ sont nulles, tandis que les $i$-èmes lignes de $E_{i,i}A$ et $E_{i,j}A$ et valent respectivement $L_i$ et $L_j$ ; par conséquent, la $i$-ème ligne de $P_{i,j}A$ vaut $L_i-L_i+L_j$, i.e. $L_j$ ;
  - par un raisonnement analogue, la $j$-ème ligne de $P_{i,j}A$ vaut $L_j-L_j+L_i$, i.e. $L_i$.

Ainsi, la matrice $P_{i,j}A$ est bien obtenue à partir de $A$ par l'échange $L_i\leftrightarrow L_j$.

**Proposition 12** Soit $(\mathcal S)$ un système linéaire et $(\widetilde{\mathcal S})$ un système obtenu à partir de $(\mathcal S)$ par une opération élémentaire sur les lignes. Montrons que $(\mathcal S)$ et $(\widetilde{\mathcal S})$ ont les mêmes solutions.
- C'est évident si l'opération réalisée est un échange de deux lignes.
- Supposons que l'opération réalisée soit une transvection : $L_i\leftarrow L_i+\lambda L_j$ ($\lambda\in\mathbb K$ et $i\neq j$).
  - Montrons que toute solution $(x_1,\dots,x_p)$ de $(\mathcal S)$ est aussi solution de $(\widetilde{\mathcal S})$. Toutes les équations de $(\widetilde{\mathcal S})$ sauf éventuellement la $i$-ème sont vérifiées (car ce sont les mêmes que celles de $(\mathcal S)$). Quant à la $i$-ème équation de $(\widetilde{\mathcal S})$, elle est également vérifiée car :
  $$\underbrace{a_{i,1}x_1+\dots+a_{i,p}x_p}_{=b_i}+\lambda\underbrace{(a_{j,1}x_1+\dots+a_{j,p}x_p)}_{=b_j}=b_i+\lambda\,b_j.$$
  - Réciproquement, le point précédent nous donne que toute solution de $(\widetilde{\mathcal S})$ est également solution de $(\mathcal S)$, car on passe de $(\widetilde{\mathcal S})$ à $(\mathcal S)$ en appliquant la transvection $L_i\leftarrow L_i-\lambda L_j$.
- Le cas où l'opération est une dilatation : $L_i\leftarrow\mu L_i$ (avec $\mu\neq0$) se traite de la même manière que le cas précédent (l'opération permettant de passer de $(\widetilde{\mathcal S})$ à $(\mathcal S)$ étant alors la dilatation $L_i\leftarrow\frac1\mu L_i$).

**Proposition 13** Les axiomes de la définition d'un anneau (la définition 12 de la page 686) sont vérifiés :
- il a déjà été mentionné que $(\mathcal M_n(\mathbb K),+)$ est un groupe commutatif ;
- le produit matriciel est une loi de composition interne sur $\mathcal M_n(\mathbb K)$, associative (cf. proposition 3), distributive par rapport à l'addition (cf. proposition 2), et possédant la matrice $I_n$ comme élément neutre.

## L5 p. 11
## II Systèmes linéaires
### 1 Définitions

On appelle **système linéaire** de $n$ équations à $p$ inconnues $x_1,\dots,x_p$ tout système du type :
$$(S):\begin{cases}a_{1,1}x_1+a_{1,2}x_2+\dots+a_{1,j}x_j+\dots+a_{1,p}x_p=b_1\\\qquad\vdots\\a_{i,1}x_1+a_{i,2}x_2+\dots+a_{i,j}x_j+\dots+a_{i,p}x_p=b_i\\\qquad\vdots\\a_{n,1}x_1+a_{n,2}x_2+\dots+a_{n,j}x_j+\dots+a_{n,p}x_p=b_n\end{cases}$$
avec $(a_{i,j})_{1\le i\le n,\,1\le j\le p}$ une famille d'éléments de $\mathbb K$ et $(b_1,\dots,b_n)\in\mathbb K^n$.
- Les $a_{i,j}$ sont appelés **coefficients** du système.
- La $n$-liste $(b_1,\dots,b_n)$ est appelée **second membre** du système.
- On appelle **solution du système** toute $p$-liste $(x_1,\dots,x_p)\in\mathbb K^p$ vérifiant les $n$ équations de $(S)$.
- Le système $(S)$ est dit **compatible** s'il admet au moins une solution.
- Lorsque $b_1=\dots=b_n=0$ on dit que le système est **homogène**, ou que le système est **sans second membre**. Tout système homogène est compatible puisqu'il admet au moins la solution nulle, i.e. la $p$-liste $(0,0,\dots,0)$.
- Le système $(S_0)$ obtenu en remplaçant tous les $b_i$ par 0 est appelé **système homogène associé** à $(S)$.

Le système $(S)$ s'écrit aussi :
$$\forall i\in[\![1,n]\!]\quad\sum_{j=1}^{p}a_{i,j}x_j=b_i.$$

### 2 Écriture matricielle d'un système linéaire
- Reprenons le système $(S)$ précédemment introduit. Alors, en notant :
$$A=(a_{i,j})_{1\le i\le n,\,1\le j\le p},\quad X=\begin{pmatrix}x_1\\\vdots\\x_p\end{pmatrix}\quad\text{et}\quad B=\begin{pmatrix}b_1\\\vdots\\b_n\end{pmatrix},$$
la $p$-liste $(x_1,\dots,x_p)$ est solution de $(S)$ si, et seulement si, $AX=B$.
- L'équation matricielle $AX=B$ s'appelle **écriture matricielle** du système $(S)$.
- La matrice $A$ s'appelle la **matrice du système**.
- Avec ces notations, le système homogène associé a pour écriture matricielle $AX=0$.

## L5 p. 12
- En notant $C_1,\dots,C_p$ les colonnes de $A$, on a $AX=\sum_{j=1}^{p}x_jC_j$. Ainsi :
  - la $p$-liste $(x_1,\dots,x_p)$ est solution de $(S)$ si, et seulement si, $\sum_{j=1}^{p}x_jC_j=B$ ;
  - le système $(S)$ est compatible si, et seulement si, $B$ s'écrit comme combinaison linéaire des colonnes de $A$.

### 3 Structure de l'ensemble des solutions

**Proposition 11.** Considérons un système linéaire :
$$(S):\ AX=B.$$
En notant $S$ et $S_0$ les ensembles des solutions des systèmes $(S)$ et $(S_0)$ respectivement, alors, si $X_1$ est une solution de $(S)$, on a :
$$S=\big\{X_1+H\mid H\in S_0\big\}\quad\text{que l'on note aussi}\quad S=X_1+S_0.$$

**Démonstration.** Il s'agit de prouver que si $X_1\in M_{n,1}(\mathbb K)$ est une solution *particulière* de $(S)$, alors, pour tout $X\in M_{n,1}(\mathbb K)$, $X$ est solution de $(S)$ si, et seulement si, $X-X_1$ est solution du système homogène $(S_0)$ associé à $(S)$. Pour $X\in M_{n,1}(\mathbb K)$, on a :
$$\begin{aligned}X\text{ solution de }(S)&\iff AX=B\\&\iff AX=AX_1\\&\iff A(X-X_1)=0\iff X-X_1\text{ solution de }(S_0).\quad\square\end{aligned}$$

### 4 Algorithme du pivot de Gauss

La méthode du **pivot de Gauss** a déjà été introduite et mise en œuvre sur des exemples de petits systèmes linéaires dans le chapitre 4 (page 113 et suivantes). Sans donner d'exemples concrets supplémentaires, nous présentons ici la méthode en toute généralité, pour des systèmes de taille $(n,p)$. Le principe est, par opérations élémentaires sur les lignes, de transformer le système $(S)$ en un système plus simple à résoudre.
Commençons par énoncer le résultat qui valide la démarche d'effectuer des opérations élémentaires sur les lignes pour résoudre un système linéaire :

**Proposition 12.** Toute opération élémentaire sur les lignes d'un système linéaire le transforme en un système linéaire qui lui est équivalent. (Démonstration page 690)

## L5 p. 13
**Présentation de la méthode du pivot de Gauss**

Considérons un système linéaire à $n$ équations et $p$ inconnues :
$$(S):\begin{cases}a_{1,1}x_1+a_{1,2}x_2+\dots+a_{1,j}x_j+\dots+a_{1,p}x_p=b_1\\\qquad\vdots\\a_{i,1}x_1+a_{i,2}x_2+\dots+a_{i,j}x_j+\dots+a_{i,p}x_p=b_i\\\qquad\vdots\\a_{n,1}x_1+a_{n,2}x_2+\dots+a_{n,j}x_j+\dots+a_{n,p}x_p=b_n.\end{cases}$$
- Si tous les coefficients devant $x_1$ sont nuls, alors l'inconnue $x_1$ n'intervient pas dans l'écriture du système.
  On résout alors le système $(\widetilde S)$, qui a la même écriture que $(S)$, mais que l'on voit comme un système à seulement $p-1$ inconnues qui sont $x_2,\dots,x_p$.
  Les solutions de $(S)$ sont alors les $p$-listes :
  $(x_1,x_2,\dots,x_p)$ avec $x_1\in\mathbb K$ et $(x_2,\dots,x_p)$ solution de $(\widetilde S)$.
- Si au moins l'un des coefficients devant $x_1$ est non nul, alors choisissons-en un, que l'on appelle **pivot**.
  - En notant $i_0$ l'indice de la ligne où se trouve le pivot choisi et en réalisant l'échange de lignes $L_{i_0}\leftrightarrow L_1$, on obtient un système équivalent à $(S)$ où le pivot choisi est le coefficient devant $x_1$ à la première ligne :
$$\begin{cases}\boxed{\tilde a_{1,1}}\,x_1+\tilde a_{1,2}x_2+\cdots+\tilde a_{1,p}x_p=\tilde b_1\\\tilde a_{2,1}\,x_1+\cdots+\tilde a_{2,p}x_p=\tilde b_2\\\qquad\vdots\\\tilde a_{n,1}\,x_1+\cdots+\tilde a_{n,p}x_p=\tilde b_n.\end{cases}$$
  - On utilise alors la première ligne pour éliminer l'inconnue $x_1$ dans les autres. Plus précisément, en réalisant les transvections suivantes (peu importe l'ordre) :
$$\forall i\in[\![2,n]\!]\quad L_i\leftarrow L_i-\frac{\tilde a_{i,1}}{\tilde a_{1,1}}L_1,$$
on obtient un système équivalent à $(S)$ de la forme ci-dessous :
$$\begin{cases}\hat a_{1,1}x_1+\hat a_{1,2}x_2+\cdots+\hat a_{1,p}x_p=\hat b_1\\\qquad\qquad\ \ \hat a_{2,2}x_2+\cdots+\hat a_{2,p}x_p=\hat b_2\\\qquad\qquad\qquad\vdots\\\qquad\qquad\ \ \hat a_{n,2}x_2+\cdots+\hat a_{n,p}x_p=\hat b_n.\end{cases}$$
  - Dans le système obtenu, on voit apparaître :
    - une équation linéaire : $(E):\ \hat a_{1,1}x_1+\cdots+\hat a_{1,p}x_p=\hat b_1$ ;

## L5 p. 14
- un système à $p-1$ inconnues formé par les $n-1$ dernières lignes :
$$(\hat S):\begin{cases}\hat a_{2,2}x_2+\cdots+\hat a_{2,p}x_p=\hat b_2\\\qquad\vdots\\\hat a_{n,2}x_2+\cdots+\hat a_{n,p}x_p=\hat b_n.\end{cases}$$

    La résolution du système $(\hat S)$ mène alors à la résolution du système $(S)$. En effet, une $p$-liste $(x_1,\dots,x_p)$ est solution de $(S)$ si, et seulement si, on a à la fois les deux propriétés suivantes :
    - $(x_2,\dots,x_p)$ est solution de $(\hat S)$ ;
    - $(x_1,\dots,x_p)$ est solution de $(E)$.

    Plus précisément, comme $\hat a_{1,1}$ est non nul, à chaque solution $(x_2,\dots,x_p)$ de $(\hat S)$ correspond une unique solution de $(S)$ qui est la $p$-liste suivante :
$$\Big(\frac1{\hat a_{1,1}}\big(\hat b_1-\hat a_{1,2}x_2-\dots-\hat a_{1,p}x_p\big),\ x_2,\dots,\ x_p\Big).\qquad(*)$$
    L'ensemble des solutions de $(S)$ est donc l'ensemble des $p$-listes de la forme $(*)$, avec $(x_2,\dots,x_p)$ solution de $(S)$.
  - Il s'agit désormais de résoudre le système $(\hat S)$ : pour ce faire, on peut itérer le processus précédent.

**Remarque.** Dans certains cas, il peut se révéler plus efficace de ne pas suivre scrupuleusement la méthode du pivot de Gauss lors de la résolution d'un système linéaire, en raisonnant éventuellement par analyse-synthèse. C'est le cas dans l'exercice 19.1 de la page 694. (marge : Exo 19.1)

## III Ensemble des matrices carrées
### 1 Généralités

**Définition 11.** Dans $M_n(\mathbb K)$, on appelle **matrice identité**, et l'on note $I_n$, la matrice :
$$I_n=\begin{pmatrix}1&&(0)\\&\ddots&\\(0)&&1\end{pmatrix}.$$

## L5 p. 28
- Soit $(i,j)\in[\![1,n]\!]^2$ tel que $i\ne j$. On a :
$$\begin{aligned}P_{i,j}A&=(I_n-E_{i,i}-E_{j,j}+E_{i,j}+E_{j,i})A\\&=A-E_{i,i}A-E_{j,j}A+E_{i,j}A+E_{j,i}A.\end{aligned}$$
  - Pour $k\in[\![1,n]\!]\setminus\{i,j\}$, les $k$-ièmes lignes des matrices $E_{i,i}A$, $E_{j,j}A$, $E_{i,j}A$ et $E_{j,i}A$ sont nulles ; par conséquent, la $k$-ième ligne de $P_{i,j}A$ vaut $L_k$ ;
  - les $i$-èmes lignes des matrices $E_{j,j}A$ et $E_{j,i}A$ sont nulles, tandis que les $i$-èmes lignes de $E_{i,i}A$ et $E_{i,j}A$ et valent respectivement $L_i$ et $L_j$ ; par conséquent, la $i$-ème ligne de $P_{i,j}A$ vaut $L_i-L_i+L_j$, *i.e.* $L_j$ ;
  - par un raisonnement analogue, la $j$-ème ligne de $P_{i,j}A$ vaut $L_j-L_j+L_i$, *i.e.* $L_i$.

  Ainsi, la matrice $P_{i,j}A$ est bien obtenue à partir de $A$ par l'échange $L_i\leftrightarrow L_j$.

**Proposition 12.** Soit $(S)$ un système linéaire et $(\widetilde S)$ un système obtenu à partir de $(S)$ par une opération élémentaire sur les lignes. Montrons que $(S)$ et $(\widetilde S)$ ont les mêmes solutions.
- C'est évident si l'opération réalisée est un échange de deux lignes.
- Supposons que l'opération réalisée soit une transvection : $L_i\leftarrow L_i+\lambda L_j$ ($\lambda\in\mathbb K$ et $i\ne j$).
  - Montrons que toute solution $(x_1,\dots,x_p)$ de $(S)$ est aussi solution de $(\widetilde S)$. Toutes les équations de $(\widetilde S)$ sauf éventuellement la $i$-ème sont vérifiées (car ce sont les mêmes que celles de $(S)$). Quant à la $i$-ème équation de $(\widetilde S)$, elle est également vérifiée car :
$$\underbrace{a_{i,1}x_1+\dots+a_{i,p}x_p}_{=b_i}+\lambda\underbrace{(a_{j,1}x_1+\dots+a_{j,p}x_p)}_{=b_j}=b_i+\lambda b_j.$$
  - Réciproquement, le point précédent nous donne que toute solution de $(\widetilde S)$ est également solution de $(S)$, car on passe de $(\widetilde S)$ à $(S)$ en appliquant la transvection $L_i\leftarrow L_i-\lambda L_j$.
- Le cas où l'opération est une dilatation : $L_i\leftarrow\mu L_i$ (avec $\mu\ne0$) se traite de la même manière que le cas précédent (l'opération permettant de passer de $(\widetilde S)$ à $(S)$ étant alors la dilatation $L_i\leftarrow\dfrac1\mu L_i$).

**Proposition 16**
- Soit $(A,B)\in T_n^+(\mathbb K)^2$. En notant $a_{i,j}$ et $b_{i,j}$ les coefficients des matrices $A$ et $B$, on a, pour $1\le k<i\le n$ :
$$[AB]_{i,k}=\sum_{j=1}^{n}a_{i,j}\,b_{j,k}.\qquad(*)$$
Soit $j\in[\![1,n]\!]$ :
  - si $j>k$, alors $b_{j,k}=0$ car $B$ est triangulaire supérieure ;
  - si $j\le k$, alors $j<i$ (puisque $k<i$) et donc $a_{i,j}=0$ car $A$ est triangulaire supérieure.

  Donc tous les termes intervenant dans la somme de la relation $(*)$ sont nuls, et l'on en déduit que $[AB]_{i,k}$ est nul. Par suite, $AB$ est une matrice triangulaire supérieure.
  On peut de plus remarquer que, pour tout $i\in[\![1,n]\!]$ : $[AB]_{i,i}=a_{i,i}\,b_{i,i}$.
- Si $(A,B)\in T_n^-(\mathbb K)^2$, alors la relation $AB=\big((AB)^T\big)^T=(B^TA^T)^T$ donne, d'après le point précédent, que $AB$ est la transposée d'une matrice triangulaire supérieure, donc est triangulaire inférieure.

## L6 p. 1
# Résumé de cours

Dans tout le chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$.

## Généralités sur les systèmes d'équations linéaires

**Définition :** On appelle **système d'équations linéaires** un système du type :
$$(S)\ \left\{\begin{array}{ll}
a_{1,1}x_1 + a_{1,2}x_2 + \cdots + a_{1,p}x_p = b_1 & (L_1)\\
a_{2,1}x_1 + a_{2,2}x_2 + \cdots + a_{2,p}x_p = b_2 & (L_2)\\
\quad\vdots\qquad\vdots\qquad\qquad\vdots\qquad\vdots\\
a_{n,1}x_1 + a_{n,2}x_2 + \cdots + a_{n,p}x_p = b_n & (L_n)
\end{array}\right.$$
- Pour $i \in [\![1,n]\!]$ et $j \in [\![1,p]\!]$, les nombres $a_{i,j} \in \mathbb{K}$ sont appelés les **coefficients** du système.
- Pour $i \in [\![1,n]\!]$ les nombres $b_i \in \mathbb{K}$ forment ce que l'on appelle le **second membre**.
- Pour $j \in [\![1,p]\!]$ les $x_j$ sont les **inconnues** du système.
- On dit que $(S)$ est un **système de $n$ équations linéaires à $p$ inconnues**.

**Remarque :** les coefficients $(a_{i,j})$ sont indexés par les couples $(i,j) \in [\![1,n]\!] \times [\![1,p]\!]$. Le premier indice $i$ est le numéro de la ligne $(L_i)$. Le deuxième indice $j$ repère la colonne, c'est-à-dire l'inconnue devant laquelle le coefficient apparaît.

**Vocabulaire :** lorsque les $b_i$ sont **tous nuls**, on dit que le système $(S)$ est **homogène**. Dans le cas général, on appelle **système homogène associé à** $(S)$, et on note $(S_o)$, le système de mêmes coefficients que $(S)$ et avec second membre nul.

**Définition :** Soit $(S)$ un système de $n$ équations linéaires à $p$ inconnues. On appelle **solution** du système $(S)$ tout $p$-uplet $(x_1,x_2,\ldots,x_p) \in \mathbb{K}^p$ tel que les $n$ équations de $(S)$ soient vérifiées. Résoudre le système $(S)$ consiste à déterminer l'ensemble $\mathcal{S}$ des solutions.
- Un système dont l'ensemble des solutions est vide est dit **incompatible**.
- Un système possédant au moins une solution est dit **compatible**.

**Remarque :** un système homogène est toujours compatible car le $p$-uplet $(0,\ldots,0)$ est solution évidente.

## Résolution des systèmes d'équations linéaires

### Opérations élémentaires sur les lignes d'un système

**Définition :** Deux systèmes $(S_1)$ et $(S_2)$ sonts dits **équivalents** s'ils ont le même ensemble de solutions. On note cette relation
$$(S_1) \iff (S_2).$$

**Théorème-Définition 5.1 — Opérations élémentaires sur les lignes d'un système.** On obtient un système équivalent à $(S)$ lorsqu'on effectue les **opérations élémentaires** suivantes :
- **échanger l'ordre des lignes** $L_i$ et $L_j$ : $(L_i \leftrightarrow L_j)$ ;
- **multiplier la ligne $L_i$ par une constante non nulle** $\lambda_i \in \mathbb{K}^\star$ : $(L_i \leftarrow \lambda_i\, L_i)$ ;
- **ajouter à la ligne $L_i$ un multiple d'une autre ligne** $L_j$ $(i \neq j)$ : $(L_i \leftarrow L_i + \lambda_j L_j)$.

## L6 p. 2
### Résolution de systèmes triangulaires

**Définition :** Un système $(S)$ de $n$ équations à $n$ inconnues est dit **triangulaire supérieur** lorsque
$$\big(\forall (i,j) \in [\![1,n]\!]^2\big),\quad \big(i>j \Rightarrow a_{i,j}=0\big).$$
Ainsi, un système triangulaire supérieur de $n$ équations à $n$ inconnues s'écrit sous la forme :
$$(S)\ \left\{\begin{array}{rl}
a_{1,1}x_1 + a_{1,2}x_2 + \cdots + a_{1,n}x_n &= b_1\\
a_{2,2}x_2 + \cdots + a_{2,n}x_n &= b_2\\
\ddots\qquad\vdots &\ \ \vdots\\
a_{n,n}x_n &= b_n
\end{array}\right.$$

**Remarque :** on définit de façon analogue les systèmes triangulaires inférieurs.

**Théorème 5.2 —** Soit $(S)$ un système triangulaire de $n$ équations à $n$ inconnues. Alors
> $(S)$ possède une unique solution si et seulement si tous les coefficients diagonaux de $(T)$ sont non nuls.

### Résolution de systèmes échelonnés

**Définition :** Un système $(S)$ de $n$ équations à $p$ inconnues est dit **échelonné** s'il existe $r \in \mathbb{N}$, $0 \leqslant r \leqslant \min(n,p)$ tel que $(S)$ s'écrive sous la forme :
$$(S)\ \left\{\begin{array}{rl}
\boldsymbol{a_{1,1}}x_1 + a_{1,2}x_2 + \cdots + a_{1,r}x_r + \cdots + a_{1,p}x_p &= b_1\\
\boldsymbol{a_{2,2}}x_2 + \cdots + a_{2,r}x_r + \cdots + a_{2,p}x_p &= b_2\\
\ddots\qquad\vdots &\ \ \vdots\\
\boldsymbol{a_{r,r}}x_r + \cdots + a_{r,p}x_p &= b_r\\
0 &= b_{r+1}\\
\vdots &\ \ \vdots\\
0 &= b_n
\end{array}\right.$$
(les $r$ premières lignes sont les « $r$ équations principales », les suivantes les « $n-r$ équations auxiliaires »)

où les coefficients diagonaux $\boldsymbol{a_{1,1}, a_{2,2}, \ldots, a_{r,r}}$ sont non nuls.

**Vocabulaire :**
- Les coefficients $a_{1,1},\ldots,a_{r,r}$ sont appelés les **pivots**.
- Les inconnues $x_1,x_2,\ldots,x_r$ sont appelées les **inconnues principales**.
- Les inconnues $x_{r+1},\ldots,x_p$ sont appelées les **variables auxiliaires** ou **paramètres**.
- $r$ s'appelle le **rang du système** $(E)$.

**Théorème 5.3 —** Soit $(S)$ un système échelonné de $n$ équations, à $p$ inconnues, de rang $r$. Alors
> $(S)$ est compatible si et seulement si les $n-r$ équations auxiliaires sont vérifiées.

Dans ce cas,
- $(S)$ possède une unique solution si et seulement si $r=p$ ;
- $(S)$ possède une infinité de solutions si et seulement si $r<p$.

## L6 p. 3
### Résolution d'un système linéaire : cas général

Le cas particulier des systèmes échelonnés est le plus important. En effet :

**Théorème 5.4 — Algorithme du pivot de Gauss.** Tout système de $n$ équations linéaires à $p$ inconnues est équivalent à un système échelonné.

**Proposition 5.5 —** Tout système de $n$ équations linéaires à $p$ inconnues possède
- **ou bien** une infinité de solutions ;
- **ou bien** aucune solution ;
- **ou bien** une unique solution.

### Structure de l'ensemble des solutions d'un système linéaire

**Proposition 5.6 — Structure de $\mathcal{S}_o$.** Soit $(S)$ un système de $n$ équations linéaires à $p$ inconnues. On note $\mathcal{S}_o$ l'ensemble des solutions du système homogène associé.
- $(0,\ldots,0)$ appartient à $\mathcal{S}_o$.
- $\forall x=(x_1,\ldots,x_p) \in \mathcal{S}_o$, $\forall y=(y_1,\ldots,y_p) \in \mathcal{S}_o$, $x+y=(x_1+y_1,\ldots,x_p+y_p) \in \mathcal{S}_o$.
- $\forall x=(x_1,\ldots,x_p) \in \mathcal{S}_o$, $\forall \lambda \in \mathbb{K}$, $\lambda\cdot x=(\lambda x_1,\ldots,\lambda x_p) \in \mathcal{S}_o$

**Proposition 5.7 — Structure de $\mathcal{S}$.** Soit $(S)$ un système compatible de $n$ équations linéaires à $p$ inconnues. Soit $x^\circ=(x_1^\circ,\ldots,x_p^\circ) \in \mathbb{K}^p$ une solution particulière de $(S)$.
Notons $\mathcal{S}$ et $\mathcal{S}_o$ les ensembles des solutions de $(S)$ et du système homogène associé $(S_o)$. Alors
$$\forall x \in \mathbb{K}^p,\quad x \in \mathcal{S} \iff x-x^\circ \in \mathcal{S}_o$$
soit en d'autres termes $\mathcal{S}=x^\circ+\mathcal{S}_o$.

## Systèmes de Cramer

**Définition :** Un système de $n$ équations linéaires à $n$ inconnues possédant une unique solution est appelé un **système de Cramer**.

**Proposition 5.8 —** Soit $(S)$ un système de $n$ équations à $n$ inconnues.
$(S)$ est de Cramer si et seulement si $(S)$ est équivalent à un système triangulaire à coefficients diagonaux tous non nuls.

**Théorème 5.9 —** Soit $(S)$ un système de $n$ équations linéaires à $n$ inconnues. Les assertions suivantes sont équivalentes (symbole $\Updownarrow$) :
- $(S)$ possède une unique solution, c'est-à-dire $(S)$ est de Cramer.
- $(S_o)$ possède une unique solution.

## L6 p. 4
# Méthodes

## Résolution des systèmes linéaires

Soit $(S)$ un système de $n$ équations linéaires à $p$ inconnues :
$$(S)\ \left\{\begin{array}{ll}
a_{1,1}x_1+a_{1,2}x_2+\cdots+a_{1,j}x_j+\cdots+a_{1,p}x_p=b_1 & (L_1)\\
\quad\vdots\\
a_{i,1}x_1+a_{i,2}x_2+\cdots+a_{i,j}x_j+\cdots+a_{i,p}x_p=b_i & (L_i)\\
\quad\vdots\\
a_{n,1}x_1+a_{n,2}x_2+\cdots+a_{n,j}x_j+\cdots+a_{n,p}x_p=b_n & (L_n)
\end{array}\right.$$

### Équivalence de systèmes d'équations linéaires

La résolution d'un système d'équations linéaires peut s'effectuer par la **méthode de substitution**. Il s'agit tout simplement de résoudre l'une des équations en l'une des inconnues : par exemple $(L_n)$ permet d'exprimer $x_p$ en fonction de $x_1,\ldots,x_{p-1}$. On remplace alors $x_p$ par cette expression dans les autres équations.
En pratique, cette méthode n'est utilisée que pour des systèmes très simples, lorsque $n$ et $p$ sont inférieurs ou égaux à 2.

Plus généralement, on utilise des **opérations élémentaires sur les lignes** du système (**théorème 5.1**). En combinant ces opérations élémentaires, on voit qu'il est possible de remplacer une ligne $L_i$ par une combinaison linéaire de lignes, pourvu que la ligne $L_i$ figure dans cette combinaison.

### Résolution d'un système triangulaire

Soit $(S)$ est un système triangulaire à coefficients diagonaux non nuls :
$$(S)\ \left\{\begin{array}{rl}
\boldsymbol{a_{1,1}}x_1 + a_{1,2}x_2+\cdots+a_{1,k}x_k+\cdots+a_{1,n}x_n &= b_1\\
\boldsymbol{a_{2,2}}x_2+\cdots+a_{2,k}x_k+\cdots+a_{2,n}x_n &= b_2\\
\ddots\qquad\vdots &\ \ \vdots\\
\boldsymbol{a_{i,i}}x_i+\cdots+a_{i,n}x_n &= b_i\\
\ddots\qquad\vdots &\ \ \vdots\\
\boldsymbol{a_{n,n}}x_n &= b_n
\end{array}\right.$$
On sait, d'après le **théorème 5.2** qu'il admet une solution unique.

**Méthode 5.1 — Comment résoudre un système triangulaire**
Pour résoudre un système triangulaire, on procède par remontée :
1. Résoudre la dernière équation, $x_n=\dfrac{b_n}{a_{n,n}}$
2. Remonter à l'avant-dernière en substituant à $x_n$ sa valeur. Ainsi, l'avant-dernière équation est une équation du premier degré en $x_{n-1}$ que l'on résout
3. Remonter à la $(n-2)^{\text{ième}}$ équation en substituant aux inconnues $x_n$ et $x_{n-1}$ les valeurs obtenues, etc…

## L6 p. 5
### Résolution d'un système échelonné

Soit $(S)$ un système échelonné de $n$ équations à $p$ inconnues de rang $r$, avec $0 \leqslant r \leqslant \min(n,p)$ :
$$(S)\ \left\{\begin{array}{rll}
\boldsymbol{a_{1,1}}x_1 + a_{1,2}x_2+\cdots+a_{1,r}x_r+\cdots+a_{1,p}x_p &= b_1 & (L_1)\\
\boldsymbol{a_{2,2}}x_2+\cdots+a_{2,r}x_r+\cdots+a_{2,p}x_p &= b_2 & (L_2)\\
\ddots\qquad\vdots &\ \ \vdots\\
\boldsymbol{a_{r,r}}x_r+\cdots+a_{r,p}x_p &= b_r & (L_r)\\
0 &= b_{r+1} & (L_{r+1})\\
\vdots &\ \ \vdots\\
0 &= b_n & (L_n)
\end{array}\right.$$

**Méthode 5.2 — Comment résoudre un système échelonné**
Dans le **théorème 5.3**, les rôles des équations principales $(L_1),\ldots,(L_r)$ et des équations auxiliaires (ou de compatibilité) $(L_{r+1}),\ldots,(L_n)$ sont bien distincts.
- S'il y a (au moins) une équation auxiliaire non compatible le système n'a pas de solutions : $\mathcal{S}=\emptyset$.
- Si toutes les équations auxiliaires sont satisfaites, le système est compatible. Deux cas se donnent :
  - **Le système est de rang maximal $p$.**
    En ce cas, il n'y a pas de variables auxiliaires. Le système est équivalent à un système triangulaire $p\times p$ à coefficients diagonaux non nuls. Par conséquent, on résout par remontée et on obtient une unique solution.
  - **Le système est de rang strictement inférieur à $p$.**
    En ce cas, il y a $p-r$ variables auxiliaires. L'ensemble des solutions est infini et paramétré par ces $p-r$ variables libres. On les *passe* au second membre et on résout en fonction de ces paramètres le système triangulaire $r\times r$ à coefficients diagonaux non nuls par remontée.

**Exemple :** résolvons dans $\mathbb{R}^4=\{(x,y,z,w)\}$ les systèmes échelonnés suivants :
$$(S_1)\left\{\begin{aligned}2x+y-2z+3w&=1\\7y+4z-5w&=6\\0&=-8.\end{aligned}\right.\quad
(S_2)\left\{\begin{aligned}2x+y-2z+3w&=1\\7y+4z-5w&=6\\2z+w&=3\\w&=1\end{aligned}\right.\quad
(S_3)\left\{\begin{aligned}2x+y-2z+3w&=1\\7y+4z-5w&=6\\2z+w&=3\end{aligned}\right.$$
1. $(S_1)$ admet une équation auxiliaire incompatible. Par conséquent, $\mathcal{S}_1=\emptyset$.
2. $(S_2)$ est triangulaire à coefficients diagonaux tous non nuls, il admet une unique solution obtenue par remontée $\mathcal{S}_2=\left\{\left(-\frac12,1,1,1\right)\right\}$.
3. $(S_3)$ est un système échelonné de rang 3. Il n'y a pas d'équation auxiliaire donc il est compatible. Il y a une variable libre, $w$. On la passe au second membre et on résout par remontée :
$$\left\{\begin{aligned}\boldsymbol{2}x+y-2z+3w&=1\\\boldsymbol{7}y+4z-5w&=6\\\boldsymbol{2}z+w&=3\end{aligned}\right.\iff\left\{\begin{aligned}x&=2-\tfrac52 w\\y&=w\\z&=\tfrac32-\tfrac w2\end{aligned}\right.$$
Ainsi $\mathcal{S}_3=\left\{\left(2-\frac52 w,\ w,\ \frac32-\frac12 w,\ w\right);\ w\in\mathbb{R}\right\}$.

## L6 p. 6
### L'algorithme de Gauss (pivot total)

Soit $(S)$ un système de $n$ équations à $p$ inconnues, à coefficients non tous nuls.
$$(S)\ \left\{\begin{array}{ll}
a_{1,1}x_1+a_{1,2}x_2+\cdots+a_{1,p}x_p=b_1 & (L_1)\\
a_{2,1}x_1+a_{2,2}x_2+\cdots+a_{2,p}x_p=b_2 & (L_2)\\
\quad\vdots\\
a_{n,1}x_1+a_{n,2}x_2+\cdots+a_{n,p}x_p=b_n & (L_n)
\end{array}\right.$$
La méthode du pivot de Gauss permet dans tous les cas de ramener la résolution du système $(S)$ à celle d'un système échelonné $(E)$.

**Méthode 5.3 — Comment échelonner un système d'équations linéaires**
Pour échelonner $(S)$ à l'aide de la méthode du pivot (total) de Gauss :
1. On commence par repérer un coefficient non nul, appelé **pivot**. Un tel pivot $(a_{i,j})$ existe par hypothèse.
2. Par échange de lignes et éventuellement permutation des inconnues, on *ramène* le pivot en première position. On a ainsi obtenu l'équivalence (avec $a_{1,1}^{(1)}\neq0$)
$$(S)\iff\left\{\begin{array}{ll}
\boldsymbol{a_{1,1}^{(1)}}x_1+a_{1,2}^{(1)}x_2+\cdots+a_{1,p}^{(1)}x_p=b_1^{(1)} & (L_1)\\
\boxed{\begin{array}{l}a_{2,1}^{(1)}x_1+a_{2,2}^{(1)}x_2+\cdots+a_{2,p}^{(1)}x_p=b_2^{(1)}\\\quad\vdots\\a_{n,1}^{(1)}x_1+a_{n,2}^{(1)}x_2+\cdots+a_{n,p}^{(1)}x_p=b_n^{(1)}\end{array}} & (S^{(1)})
\end{array}\right.$$
3. On échelonne le système en **éliminant** l'inconnue $x_1$ du système $(S^{(1)})$ au moyen d'opérations élémentaires avec la ligne du pivot. Par exemple, on peut effectuer pour $i\in[\![2,n]\!]$ l'opération élémentaire $L_i\leftarrow L_i-\dfrac{a_{i_1}^{(1)}}{a_{1,1}^{(1)}}L_1$.
On se ramène ainsi à un système du type :
$$(S)\iff\left\{\begin{array}{ll}
\boldsymbol{a_{1,1}^{(1)}}x_1+a_{1,2}^{(1)}x_2+\cdots+a_{1,p}^{(1)}x_p=b_1^{(1)} & (L_1)\\
\boxed{\begin{array}{r}a_{2,2}^{(2)}x_2+\cdots+a_{2,p}^{(2)}x_p=b_2^{(2)}\\\vdots\qquad\\a_{n,2}^{(2)}x_2+\cdots+a_{n,p}^{(2)}x_p=b_n^{(2)}\end{array}} & (S^{(2)})
\end{array}\right.$$
4. Deux cas se présentent :
   - si le système $S^{(2)}$ a tous ses coefficients nuls, le système est échelonné ;
   - sinon, on applique la procédure ci-dessus, à partir de 1. au système $(S^{(2)})$ et ainsi de suite …

**En pratique :**
1. On n'effectue une permutation des inconnues que lorsque c'est indispensable.
2. Il peut être commode d'encadrer les pivots successifs (ils seront indiqués en gras ici).
3. On arrête l'algorithme de Gauss dès qu'apparaît une équation auxiliaire incompatible.

## L6 p. 7
**Méthode 5.4 — Comment résoudre un système d'équations linéaires**
Des opérations élémentaires *évidentes* sur les lignes permettent-elles de trouver un système équivalent beaucoup plus simple ? Sinon, dans tous les cas, la résolution de $(S)$ s'effectue en deux étapes :
1. La **méthode du pivot de Gauss** (**méthode 5.3**) permet de se ramener par opérations élémentaires sur les lignes à un système échelonné, $(S)$.
2. On résout alors $(S)$ à l'aide de la **méthode 5.2**.

**Exemple :** on considère le système de 4 équations à 3 inconnues
$$(S)\ \left\{\begin{array}{ll}x+2y-3z=4 & (L_1)\\x+3y+z=11 & (L_2)\\2x+5y-4z=13 & (L_3)\\4x+11y=37 & (L_4)\end{array}\right..$$
Résolvons $(S)$ à l'aide de la méthode du pivot de Gauss.

1.
$$(S)\iff\left\{\begin{array}{r|l}x+2y-3z=4 & L_1\\x+3y+z=11 & L_2\\2x+5y-4z=13 & L_3\\4x+11y=37 & L_4\end{array}\right.\iff\left\{\begin{array}{r|l}\boldsymbol{1}x+2y-3z=4 & \\\boldsymbol{1}y+4z=7 & L_2\leftarrow L_2-L_1\\y+2z=5 & L_3\leftarrow L_3-2L_1\\3y+12z=21 & L_4\leftarrow L_4-4L_1\end{array}\right.$$
$$\iff\left\{\begin{array}{r|l}\boldsymbol{1}x+2y-3z=4 & \\\boldsymbol{1}y+4z=7 & \\\boldsymbol{1}z=1 & L_3\leftarrow(1/2)(L_2-L_3)\\0=0 & L_4\leftarrow L_4-3L_2\end{array}\right.$$
2. Ainsi, $(S)$ est équivalent à un système échelonné compatible de rang 3. Par remontée, il vient :
$$(S)\iff\left\{\begin{aligned}x+2y-3z&=4\\y+4z&=7\\z&=1\end{aligned}\right.\iff\left\{\begin{aligned}x&=1\\y&=3\\z&=1\end{aligned}\right.$$
Par conséquent, $(S)$ admet pour unique solution le triplet $(1,3,1)$.

**Mise en œuvre : exercice 5.1, exercice 5.3.**

## Résoudre et discuter un système d'équations linéaires à paramètres

### Lorsque les paramètres apparaissent au second membre

**Méthode 5.5 — Comment résoudre un système à second membre paramétré**
1. On applique à la lettre la **méthode 5.3** pour se ramener à un système échelonné.
2. Ensuite la **méthode 5.2** permet de guider la discussion.
   - Si $r=n$, alors le système a une solution unique si $n=p$ ou une infinité de solutions si $n<p$. Ces solutions dépendent des valeurs des paramètres.
   - Si $r<n$, il y a $n-r$ équations de compatibilités $b_{r+1}=0,\ldots,b_n=0$. Comme les seconds membres $b_i$ dépendent des paramètres, il convient de discuter sur la valeur des paramètres. $(S)$ n'a de solutions que si les relations de compatibilité sont vérifées, donc pour certaines valeurs des paramètres.

## L6 p. 8
**Exemple :** soit
$$(S)\ \left\{\begin{aligned}x-3y+7z&=a\\x+2y-3z&=b\\7x+4y-z&=c\end{aligned}\right.,$$
où $a,b$ et $c$ sont trois paramètres réels.

1. On commence par échelonner le système $(S)$
$$(S)\iff\left\{\begin{array}{r|l}\boldsymbol{1}x-3y+7z=a & L_1\\x+2y-3z=b & L_2\\7x+4y-z=c & L_3\end{array}\right.$$
$$\iff\left\{\begin{array}{r|l}\boldsymbol{1}x-3y+7z=a & L_1\\5y-10z=-a+b & L_2\leftarrow L_2-L_1\\25y-50z=-7a+c & L_3\leftarrow L_3-7L_1\end{array}\right.$$
$$\iff\left\{\begin{array}{r|l}\boldsymbol{1}x-3y+7z=a & L_1\\\boldsymbol{1}y-2z=-a/5+b/5 & L_2\leftarrow\frac15 L_2\\0z=-2a-5b+c & L_3\leftarrow L_3-5L_2\end{array}\right.$$
$$\iff\left\{\begin{array}{r|l}\boldsymbol{1}x+z=2a/5+3b/5 & L_1\leftarrow L_1+3L_2\\\boldsymbol{1}y-2z=-a/5+b/5 & L_2\\0z=-2a-5b+c & L_3\end{array}\right.$$
2. D'où la discussion suivante :
- Si $-2a-5b+c\neq0$, le système (de rang $r=2<n=3$) n'a pas de solution.
- Si $-2a-5b+c=0$, le système (toujours de rang $r=2$) a une infinité de solutions. La variable $z$ devient une inconnue auxiliaire. L'ensemble des solutions est
$$\mathcal{S}=\{(-z+\tfrac25 a+\tfrac35 b,\ 2z-\tfrac15 a+\tfrac15 b,\ z),\ z\in\mathbb{R}\}.$$

**Mise en œuvre : exercice 5.4.**

### Lorsque les paramètres apparaissent au premier membre

Dans ce cas, il y a parfois des situations où l'on ne peut être certain de la non nullité des coefficients. Nous serons donc contraints de discuter plusieurs cas. La bonne méthode c'est de retarder au maximum cette discussion.

**Méthode 5.6 — Comment résoudre un système à coefficients paramétrés**
1. Par opérations élémentaires sur les lignes du système, on triangularise le système. À la différence du pivot de Gauss, il se peut que les coefficients de la diagonale principale s'annulent pour certaines valeurs du (des) paramètre(s).
2. On distingue plusieurs cas pour les valeurs des paramètres suivant qu'elles annulent, ou pas, les coefficients de la diagonale principale.

**Exemple :** résolvons le système homogène
$$(S_m)\ \left\{\begin{aligned}(1-m)x+2y-z&=0\\-2x-(3+m)y+3z&=0\\x+y-(2+m)z&=0\end{aligned}\right..$$

## L6 p. 9
1. On triangularise le système.
$$(S_m)\iff\left\{\begin{array}{r|l}(1-m)x+2y-z=0 & L_1\\-2x-(3+m)y+3z=0 & L_2\\x+y-(2+m)z=0 & L_3\end{array}\right.$$
$$\iff\left\{\begin{array}{r|l}x+y-(2+m)z=0 & L_1\leftrightarrow L_3\\-2x-(3+m)y+3z=0 & L_2\\(1-m)x+2y-z=0 & L_1\leftrightarrow L_1\end{array}\right.$$
$$\iff\left\{\begin{array}{r|l}x+y-(2+m)z=0 & L_1\\-(1+m)y-(1+2m)z=0 & L_2\leftarrow L_2+2L_1\\(1+m)y+(1-m-m^2)z=0 & L_3\leftarrow L_3+(m-1)L_1\end{array}\right.$$
$$(S_m)\iff\left\{\begin{array}{r|l}x+y-(2+m)z=0 & L_1\\-(1+m)y-(1+2m)z=0 & L_2\\-(m^2+3m)z=0 & L_3\leftarrow L_3+L_2\end{array}\right.$$
2. Ce dernier système est triangulaire, il est temps de rentrer dans la discussion.

- Si $m+1\neq0$, c'est-à-dire si $m\neq-1$, on fait les opérations : $L_2\leftarrow\dfrac{1}{-1-m}L_2$ et $L_1\leftarrow L_1-L_2$, ce qui donne :
$$(S_m)\iff\left\{\begin{aligned}x-(3+5m+m^2)/(1+m)z&=0\\y+(1+2m)/(1+m)z&=0\\-(3m+m^2)z&=0\end{aligned}\right.$$
- Si $m\in\{-3,0\}$, la dernière équation disparaît et $(S_m)$ est de rang 2. Notons $\mathcal{S}_m$ l'ensemble des solutions de $(S_m)$. On a alors :
$$\mathcal{S}_m=\left\{\left(\frac{3+5m+m^2}{1+m}z,\ \frac{-1-2m}{1+m}z,\ z\right),\ z\in\mathbb{R}\right\}.$$
- Si $m\notin\{-3,-1,0\}$, $(S_m)$ est de rang 3, il n'y a plus d'inconnue auxiliaire et la dernière équation donne $z=0$. Puis, en remontant, on a $y=0$ et $x=0$.
$$\mathcal{S}_m=\{(0,0,0)\}.$$
- Finalement, si $m=-1$, on a :
$$(S_{-1})\iff\left\{\begin{aligned}x+y-z&=0\\z&=0\\2z&=0\end{aligned}\right.\iff\left\{\begin{aligned}x+y-z&=0\\z&=0\\0&=0\end{aligned}\right.$$
Ce système est échelonné et de rang 2. On a $z=0$ et $x=-y$ ce qui donne :
$$\mathcal{S}_{-1}=\{(-y,y,0),\ y\in\mathbb{R}\}.$$
On a encore une infinité de solutions.

**Mise en œuvre : exercice 5.5, exercice 5.6.**

## L6 p. 10
## Intersections en géométrie du plan et de l'espace

Cette partie est essentiellement basée sur des souvenirs de Terminale, mis au service de la résolution de systèmes linéaires.
- Dans le plan, une droite $\mathcal{D}$ passant par $M_0(x_0,y_0)$ et de vecteur directeur (non nul) $\vec u(\alpha,\beta)$ est l'ensemble des points $M(x,y)$ tels que : $\exists t\in\mathbb{R}$, $\overrightarrow{M_0M}=t\vec u$, que l'on peut écrire aussi : $M=M_0+t\vec u$.
- Dans l'espace, une droite $\mathcal{D}$ passant par $M_0(x_0,y_0,z_0)$ et de vecteur directeur $\vec u(\alpha,\beta,\gamma)$ est l'ensemble des points $M(x,y,z)$ tels que : $\exists t\in\mathbb{R}$, $\overrightarrow{M_0M}=t\vec u$, que l'on peut écrire aussi : $M=M_0+t\vec u$.
- Dans l'espace, un plan $\mathcal{P}$ passant par $M_0(x_0,y_0,z_0)$ et de couple de vecteurs directeurs (non colinéaires) $\vec u_1(\alpha_1,\beta_1,\gamma_1)$, $\vec u_2(\alpha_2,\beta_2,\gamma_2)$ est l'ensemble des points $M(x,y,z)$ tels que $\exists(t_1,t_2)\in\mathbb{R}^2$, $\overrightarrow{M_0M}=t_1\vec u_1+t_2\vec u_2$.

En traduisant ces égalités vectorielles en coordonnées, on obtient les

**Systèmes d'équations paramétriques**

| d'une droite du plan | d'une droite de l'espace | d'un plan de l'espace |
|---|---|---|
| $\begin{cases}x=x_0+\alpha t\\y=y_0+\beta t\end{cases}$ | $\begin{cases}x=x_0+\alpha t\\y=y_0+\beta t\\z=z_0+\gamma t\end{cases}$ | $\begin{cases}x=x_0+t_1\alpha_1+t_2\alpha_2\\y=y_0+t_1\beta_1+t_2\beta_2\\z=z_0+t_1\gamma_1+t_2\gamma_2\end{cases}$ |

**Méthode 5.7 — Comment passer des équations paramétriques aux cartésiennes**
Qu'il s'agisse d'une droite du plan ou de l'espace, ou bien d'un plan de l'espace, la méthode générale est la même :
1. On considère le(s) paramètre(s) $t$ (ou $t_1,t_2$) comme inconnue(s) du système d'équations paramétriques.
2. On échelonne le système d'inconnue(s) $t$ (ou $t_1,t_2$) à l'aide de la **méthode 5.3**.
- Pour une droite du plan, comme le vecteur directeur est non nul, le système est de rang 1, il admet donc une équation de compatibilité : c'est l'équation cartésienne de $\mathcal{D}$ !
- Pour une droite de l'espace, comme le vecteur directeur est non nul, le système est de rang 1, il admet donc deux équations de compatibilité : c'est le système d'équations cartésiennes de $\mathcal{D}$ !
- Pour un plan de l'espace, comme les vecteurs directeurs sont non colinéaires, le système est de rang 2, il admet donc une équation de compatibilité : c'est l'équation cartésienne de $\mathcal{P}$ !

**Exemple :** on considère dans l'espace les trois points : $A(-1,2,1)$, $B(1,-6,-1)$, $C(2,2,2)$.
Vérifions d'abord que les points $A,B$ et $C$ définissent un plan $\mathcal{P}$. Les vecteurs $\overrightarrow{AB}(2,-8,-2)$ et $\overrightarrow{AC}(3,0,1)$ ne sont pas colinéaires car leurs coordonnées ne sont pas proportionnelles. Les points $A,B,C$ n'étant pas alignés, définissent bien un plan $\mathcal{P}$. Un repère de $\mathcal{P}$ est $\left(A,\overrightarrow{AB},\overrightarrow{AC}\right)$, et par conséquent un point $M(x,y,z)$ appartient à $\mathcal{P}$ si et seulement s'il existe des réels $t_1$ et $t_2$ tels que $\overrightarrow{AM}=t_1\overrightarrow{AB}+t_2\overrightarrow{AC}$.

## L6 p. 11
1. $\mathcal{P}$ a donc pour système d'équations paramétriques
$$(S)\ \left\{\begin{aligned}x&=-1+2t_1+3t_2\\y&=2-8t_1\\z&=1-2t_1+t_2\end{aligned}\right..$$
2. On échelonne ce système d'inconnues $t_1$ et $t_2$ par la méthode du **pivot de Gauss**. Il vient
$$\left\{\begin{array}{r|l}2t_1+3t_2=x+1 & (L_1)\\8t_1=2-y & (L_2)\\2t_1-t_2=1-z & (L_3)\end{array}\right.\iff\left\{\begin{array}{r|l}\boldsymbol{8}t_1=2-y & L_1\leftarrow L_2\\12t_2=4x+y+2 & L_2\leftarrow 4L_1-L_2\\4t_2=-2-y+4z & L_3\leftarrow L_2-4L_3\end{array}\right.$$
$$\iff\left\{\begin{array}{r|l}\boldsymbol{8}t_1=2-y & \\\boldsymbol{12}t_2=4x+y+2 & \\0=4x+4y-12z+8 & L_3\leftarrow L_2-3L_3\end{array}\right.$$
Ce système n'est compatible que si $x+y-3z+2=0$, c'est une équation du plan $\mathcal{P}$.

**Méthode 5.8 — Comment déterminer l'intersection de plans dans l'espace**
Supposons connues des équations cartésiennes de deux plans. Un point $M(x,y,z)$ appartient à l'intersection de ces plans si et seulement si ses coordonnées vérifient le système linéaire formé des deux équations cartésiennes. On échelonne ce système.
- S'il est de rang 2, l'intersection est une droite (on dit que les deux plans sont sécants).
- Sinon, (les plans sont parallèles) l'intersection est vide ou le plan commun.

**Exemple :** on sait qu'une équation du plan $\mathcal{P}$ de l'exemple précédent est $x+y-3z+2=0$. Soit le plan $\Pi$ d'équation $x-3y+z-4=0$. Les plans $\Pi$ et $\mathcal{P}$ sont-ils sécants ?
On échelonne le système $(S)\ \begin{cases}x+y-3z+2=0\\x-3y+z-4=0\end{cases}$. On obtient $(S)\iff\begin{cases}x+y-3z+2=0\\4y-4z+6=0\end{cases}$.
Le système est de rang 2. $\Pi\cap\mathcal{P}$ est une droite, notée $\mathcal{D}$. Il y a une variable libre, $z$. On la passe au second membre et on résout par remontée.
$$(S)\iff\left\{\begin{aligned}x&=2z-\tfrac12\\y&=z-\tfrac32\end{aligned}\right.$$
On remarque que le point $A(\frac12,-1,\frac12)\in\mathcal{D}$ et que le vecteur $\vec u(2,1,1)$ dirige $\mathcal{D}$.

**Méthode 5.9 — Comment déterminer l'intersection d'une droite et d'un plan**
Supposons connues un système d'équations cartésiennes d'une droite $\mathcal{D}$ et une équation d'un plan $\mathcal{P}$. $M(x,y,z)$ appartient à $\mathcal{P}\cap\mathcal{D}$ si et seulement si ses coordonnées vérifient le système linéaire formé des trois équations. On échelonne ce système à l'aide de la **méthode 5.3** :
- S'il est de rang 3, l'intersection est un point.
- Sinon, l'intersection est l'ensemble vide ou la droite $\mathcal{D}$.

**Mise en œuvre : exercice 5.10.**

## L7 p. 1
Systèmes linéaires

Vidéo ■ partie 1. Introduction aux systèmes d'équations linéaires
Vidéo ■ partie 2. Théorie des systèmes linéaires
Vidéo ■ partie 3. Résolution par la méthode du pivot de Gauss
Fiche d'exercices ♦ Systèmes d'équations linéaires

1. Introduction aux systèmes d'équations linéaires

L'algèbre linéaire est un outil essentiel pour toutes les branches des mathématiques, en particulier lorsqu'il s'agit de modéliser puis résoudre numériquement des problèmes issus de divers domaines : des sciences physiques ou mécaniques, des sciences du vivant, de la chimie, de l'économie, des sciences de l'ingénieur ...
Les systèmes linéaires interviennent à travers leurs applications dans de nombreux contextes, car ils forment la base calculatoire de l'algèbre linéaire. Ils permettent également de traiter une bonne partie de la théorie de l'algèbre linéaire en dimension finie. C'est pourquoi ce cours commence avec une étude des équations linéaires et de leur résolution.
Le but de ce chapitre est essentiellement pratique : il s'agit de résoudre des systèmes linéaires. La partie théorique sera revue et prouvée dans le chapitre « Matrices ».

1.1. Exemple : deux droites dans le plan

L'équation d'une droite dans le plan $(Oxy)$ s'écrit
$$ax + by = e$$
où $a$, $b$ et $e$ sont des paramètres réels, $a$ et $b$ n'étant pas simultanément nuls. Cette équation s'appelle équation linéaire dans les variables (ou inconnues) $x$ et $y$.

Par exemple, $2x + 3y = 6$ est une équation linéaire, alors que les équations suivantes ne sont pas des équations linéaires :
$$2x + y^2 = 1 \quad\text{ou}\quad y = \sin(x) \quad\text{ou}\quad x = \sqrt{y}.$$

Considérons maintenant deux droites $D_1$ et $D_2$ et cherchons les points qui sont simultanément sur ces deux droites. Un point $(x,y)$ est dans l'intersection $D_1 \cap D_2$ s'il est solution du système :
$$\begin{cases} ax+by = e \\ cx+dy = f \end{cases} \qquad (S)$$
Trois cas se présentent alors :
1. Les droites $D_1$ et $D_2$ se coupent en un seul point. Dans ce cas, illustré par la figure de gauche, le système $(S)$ a une seule solution.
2. Les droites $D_1$ et $D_2$ sont parallèles. Alors le système $(S)$ n'a pas de solution. La figure du centre illustre cette situation.
3. Les droites $D_1$ et $D_2$ sont confondues et, dans ce cas, le système $(S)$ a une infinité de solutions.

## L7 p. 2
[FIGURE p.2 : repère (x, y), deux droites D1 et D2 sécantes (figure de gauche)]
[FIGURE p.2 : repère (x, y), deux droites D1 et D2 parallèles distinctes (figure du centre)]
[FIGURE p.2 : repère (x, y), une seule droite notée D1 = D2 (figure de droite)]

Nous verrons plus loin que ces trois cas de figure (une seule solution, aucune solution, une infinité de solutions) sont les seuls cas qui peuvent se présenter pour n'importe quel système d'équations linéaires.

1.2. Résolution par substitution

Pour savoir s'il existe une ou plusieurs solutions à un système linéaire, et les calculer, une première méthode est la substitution. Par exemple pour le système :
$$\begin{cases} 3x+2y = 1 \\ 2x-7y = -2 \end{cases} \qquad (S)$$
Nous réécrivons la première ligne $3x+2y=1$ sous la forme $y = \frac12 - \frac32 x$. Et nous remplaçons (nous substituons) le $y$ de la seconde équation, par l'expression $\frac12 - \frac32 x$. Nous obtenons un système équivalent :
$$\begin{cases} y = \frac12 - \frac32 x \\ 2x - 7(\frac12 - \frac32 x) = -2 \end{cases}$$
La seconde équation est maintenant une expression qui ne contient que des $x$, et on peut la résoudre :
$$\begin{cases} y = \frac12 - \frac32 x \\ (2+7\times\frac32)x = -2+\frac72 \end{cases} \iff \begin{cases} y = \frac12 - \frac32 x \\ x = \frac{3}{25} \end{cases}$$
Il ne reste plus qu'à remplacer dans la première ligne la valeur de $x$ obtenue :
$$\begin{cases} y = \frac{8}{25} \\ x = \frac{3}{25} \end{cases}$$
Le système $(S)$ admet donc une solution unique $(\frac{3}{25}, \frac{8}{25})$. L'ensemble des solutions est donc
$$\mathcal S = \left\{ \left( \frac{3}{25}, \frac{8}{25} \right) \right\}.$$

1.3. Exemple : deux plans dans l'espace

Dans l'espace $(Oxyz)$, une équation linéaire est l'équation d'un plan :
$$ax+by+cz = d$$
(on suppose ici que $a$, $b$ et $c$ ne sont pas simultanément nuls).
L'intersection de deux plans dans l'espace correspond au système suivant à 2 équations et à 3 inconnues :
$$\begin{cases} ax+by+cz = d \\ a'x+b'y+c'z = d' \end{cases}$$
Trois cas se présentent alors :
- les plans sont parallèles (et distincts) et il n'y a alors aucune solution au système,
- les plans sont confondus et il y a une infinité de solutions au système,
- les plans se coupent en une droite et il y a une infinité de solutions.

Exemple 1.
1. Le système $\begin{cases} 2x+3y-4z = 7 \\ 4x+6y-8z = -1 \end{cases}$ n'a pas de solution. En effet, en divisant par 2 la seconde équation, on obtient le système équivalent : $\begin{cases} 2x+3y-4z = 7 \\ 2x+3y-4z = -\frac12 \end{cases}$. Les deux lignes sont clairement incompatibles : aucun $(x,y,z)$ ne peut vérifier à la fois $2x+3y-4z=7$ et $2x+3y-4z=-\frac12$. L'ensemble des solutions est donc $\mathcal S = \varnothing$.

## L7 p. 3
2. Pour le système $\begin{cases} 2x+3y-4z = 7 \\ 4x+6y-8z = 14 \end{cases}$, les deux équations définissent le même plan ! Le système est donc équivalent à une seule équation : $2x+3y-4z=7$. Si on réécrit cette équation sous la forme $z = \frac12 x + \frac34 y - \frac74$, alors on peut décrire l'ensemble des solutions sous la forme : $\mathcal S = \left\{ (x, y, \frac12 x + \frac34 y - \frac74) \mid x, y \in \mathbb R \right\}$.
3. Soit le système $\begin{cases} 7x+2y-2z = 1 \\ 2x+3y+2z = 1 \end{cases}$. Par substitution :
$$\begin{cases} 7x+2y-2z=1 \\ 2x+3y+2z=1 \end{cases} \iff \begin{cases} z = \frac72 x + y - \frac12 \\ 2x+3y+2\left(\frac72 x + y - \frac12\right) = 1 \end{cases}$$
$$\iff \begin{cases} z = \frac72 x+y-\frac12 \\ 9x+5y=2 \end{cases} \iff \begin{cases} z = \frac72 x+y-\frac12 \\ y = -\frac95 x+\frac25 \end{cases} \iff \begin{cases} z = \frac{17}{10}x - \frac{1}{10} \\ y = -\frac95 x+\frac25 \end{cases}$$
Pour décrire l'ensemble des solutions, on peut choisir $x$ comme paramètre :
$$\mathcal S = \left\{ \left( x, -\frac95 x+\frac25, \frac{17}{10}x-\frac{1}{10} \right) \mid x \in \mathbb R \right\}.$$
Géométriquement : nous avons trouvé une équation paramétrique de la droite définie par l'intersection de deux plans.

Du point de vue du nombre de solutions, nous constatons qu'il n'y a que deux possibilités, à savoir aucune solution ou une infinité de solutions. Mais les deux derniers cas ci-dessus sont néanmoins très différents géométriquement et il semblerait que dans le second cas (plans confondus), l'infinité de solutions soit plus grande que dans le troisième cas. Les chapitres suivants nous permettront de rendre rigoureuse cette impression.
Si on considère trois plans dans l'espace, une autre possibilité apparaît : il se peut que les trois plans s'intersectent en un seul point.

1.4. Résolution par la méthode de Cramer

On note $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad-bc$ le déterminant. On considère le cas d'un système de 2 équations à 2 inconnues :
$$\begin{cases} ax+by = e \\ cx+dy = f \end{cases}$$
Si $ad-bc \neq 0$, on trouve une unique solution dont les coordonnées $(x,y)$ sont :
$$x = \frac{\begin{vmatrix} e & b \\ f & d \end{vmatrix}}{\begin{vmatrix} a & b \\ c & d \end{vmatrix}} \qquad y = \frac{\begin{vmatrix} a & e \\ c & f \end{vmatrix}}{\begin{vmatrix} a & b \\ c & d \end{vmatrix}}$$
Notez que le dénominateur égale le déterminant pour les deux coordonnées et est donc non nul. Pour le numérateur de la première coordonnée $x$, on remplace la première colonne par le second membre ; pour la seconde coordonnée $y$, on remplace la seconde colonne par le second membre.

Exemple 2.
Résolvons le système $\begin{cases} tx-2y = 1 \\ 3x+ty = 1 \end{cases}$ suivant la valeur du paramètre $t \in \mathbb R$.
Le déterminant associé au système est $\begin{vmatrix} t & -2 \\ 3 & t \end{vmatrix} = t^2+6$ et ne s'annule jamais. Il existe donc une unique solution $(x,y)$ et elle vérifie :
$$x = \frac{\begin{vmatrix} 1 & -2 \\ 1 & t \end{vmatrix}}{t^2+6} = \frac{t+2}{t^2+6}, \qquad y = \frac{\begin{vmatrix} t & 1 \\ 3 & 1 \end{vmatrix}}{t^2+6} = \frac{t-3}{t^2+6}.$$
Pour chaque $t$, l'ensemble des solutions est $\mathcal S = \left\{ \left( \frac{t+2}{t^2+6}, \frac{t-3}{t^2+6} \right) \right\}$.

1.5. Résolution par inversion de matrice

En termes matriciels, le système linéaire
$$\begin{cases} ax+by = e \\ cx+dy = f \end{cases}$$

## L7 p. 4
est équivalent à
$$AX = Y \quad\text{où}\quad A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}, \quad X = \begin{pmatrix} x \\ y \end{pmatrix}, \quad Y = \begin{pmatrix} e \\ f \end{pmatrix}.$$
Si le déterminant de la matrice $A$ est non nul, c'est-à-dire si $ad-bc \neq 0$, alors la matrice $A$ est inversible et
$$A^{-1} = \frac{1}{ad-bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$
et l'unique solution $X = \begin{pmatrix} x \\ y \end{pmatrix}$ du système est donnée par
$$X = A^{-1}Y.$$

Exemple 3.
Résolvons le système $\begin{cases} x+y = 1 \\ x+t^2 y = t \end{cases}$ suivant la valeur du paramètre $t \in \mathbb R$.
Le déterminant du système est $\begin{vmatrix} 1 & 1 \\ 1 & t^2 \end{vmatrix} = t^2-1$.
Premier cas. $t \neq +1$ et $t \neq -1$. Alors $t^2-1 \neq 0$. La matrice $A = \begin{pmatrix} 1 & 1 \\ 1 & t^2 \end{pmatrix}$ est inversible d'inverse $A^{-1} = \frac{1}{t^2-1} \begin{pmatrix} t^2 & -1 \\ -1 & 1 \end{pmatrix}$. Et la solution $X = \begin{pmatrix} x \\ y \end{pmatrix}$ est
$$X = A^{-1}Y = \frac{1}{t^2-1} \begin{pmatrix} t^2 & -1 \\ -1 & 1 \end{pmatrix} \begin{pmatrix} 1 \\ t \end{pmatrix} = \frac{1}{t^2-1} \begin{pmatrix} t^2-t \\ t-1 \end{pmatrix} = \begin{pmatrix} \frac{t}{t+1} \\ \frac{1}{t+1} \end{pmatrix}.$$
Pour chaque $t \neq \pm1$, l'ensemble des solutions est $\mathcal S = \left\{ \left( \frac{t}{t+1}, \frac{1}{t+1} \right) \right\}$.
Deuxième cas. $t = +1$. Le système s'écrit alors : $\begin{cases} x+y = 1 \\ x+y = 1 \end{cases}$ et les deux équations sont identiques. Il y a une infinité de solutions : $\mathcal S = \left\{ (x, 1-x) \mid x \in \mathbb R \right\}$.
Troisième cas. $t = -1$. Le système s'écrit alors : $\begin{cases} x+y = 1 \\ x+y = -1 \end{cases}$, les deux équations sont clairement incompatibles et donc $\mathcal S = \varnothing$.

Mini-exercices.
1. Tracer les droites d'équations $\begin{cases} x-2y = -1 \\ -x+3y = 3 \end{cases}$ et résoudre le système linéaire de trois façons différentes : substitution, méthode de Cramer, inverse d'une matrice. Idem avec $\begin{cases} 2x-y = 4 \\ 3x+3y = -5 \end{cases}$.
2. Résoudre suivant la valeur du paramètre $t \in \mathbb R$ : $\begin{cases} 4x-3y = t \\ 2x-y = t^2 \end{cases}$.
3. Discuter et résoudre suivant la valeur du paramètre $t \in \mathbb R$ : $\begin{cases} tx-y = 1 \\ x+(t-2)y = -1 \end{cases}$. Idem avec $\begin{cases} (t-1)x+y = 1 \\ 2x+ty = -1 \end{cases}$.

2. Théorie des systèmes linéaires

2.1. Définitions

Définition 1.
On appelle équation linéaire dans les variables (ou inconnues) $x_1, \dots, x_p$ toute relation de la forme
$$a_1x_1 + \cdots + a_px_p = b, \qquad (1)$$
où $a_1, \dots, a_p$ et $b$ sont des nombres réels donnés.

Remarque.
- Il importe d'insister ici sur le fait que ces équations linéaires sont implicites, c'est-à-dire qu'elles décrivent des relations entre les variables, mais ne donnent pas directement les valeurs que peuvent prendre les variables.
- Résoudre une équation signifie donc la rendre explicite, c'est-à-dire rendre plus apparentes les valeurs que les variables peuvent prendre.

## L7 p. 5
- On peut aussi considérer des équations linéaires de nombres rationnels ou de nombres complexes.

Soit $n \geqslant 1$ un entier.

Définition 2.
Un système de $n$ équations linéaires à $p$ inconnues est une liste de $n$ équations linéaires.

On écrit usuellement de tels systèmes en $n$ lignes placées les unes sous les autres.

Exemple 4.
Le système suivant a 2 équations et 3 inconnues :
$$\begin{cases} x_1 - 3x_2 + x_3 = 1 \\ -2x_1 + 4x_2 - 3x_3 = 9 \end{cases}$$
La forme générale d'un système linéaire de $n$ équations à $p$ inconnues est la suivante :
$$\begin{cases}
a_{11}x_1 + a_{12}x_2 + a_{13}x_3 + \cdots + a_{1p}x_p = b_1 & (\leftarrow \text{équation } 1) \\
a_{21}x_1 + a_{22}x_2 + a_{23}x_3 + \cdots + a_{2p}x_p = b_2 & (\leftarrow \text{équation } 2) \\
\quad\vdots \\
a_{i1}x_1 + a_{i2}x_2 + a_{i3}x_3 + \cdots + a_{ip}x_p = b_i & (\leftarrow \text{équation } i) \\
\quad\vdots \\
a_{n1}x_1 + a_{n2}x_2 + a_{n3}x_3 + \cdots + a_{np}x_p = b_n & (\leftarrow \text{équation } n)
\end{cases}$$
Les nombres $a_{ij}$, $i = 1,\dots,n$, $j = 1,\dots,p$, sont les coefficients du système. Ce sont des données. Les nombres $b_i$, $i = 1,\dots,n$, constituent le second membre du système et sont également des données.
Il convient de bien observer comment on a rangé le système en lignes (une ligne par équation) numérotées de 1 à $n$ par l'indice $i$, et en colonnes : les termes correspondant à une même inconnue $x_j$ sont alignés verticalement les uns sous les autres. L'indice $j$ varie de 1 à $p$. Il y a donc $p$ colonnes à gauche des signes d'égalité, plus une colonne supplémentaire à droite pour le second membre. La notation avec double indice $a_{ij}$ correspond à ce rangement : le premier indice (ici $i$) est le numéro de ligne et le second indice (ici $j$) est le numéro de colonne. Il est extrêmement important de toujours respecter cette convention.
Dans l'exemple 4, on a $n=2$ (nombre d'équations = nombre de lignes), $p=3$ (nombre d'inconnues = nombre de colonnes à gauche du signe =) et $a_{11}=1$, $a_{12}=-3$, $a_{13}=1$, $a_{21}=-2$, $a_{22}=4$, $a_{23}=-3$, $b_1=1$ et $b_2=9$.

Définition 3.
Une solution du système linéaire est une liste de $p$ nombres réels $(s_1, s_2, \dots, s_p)$ (un $p$-uplet) tels que si l'on substitue $s_1$ pour $x_1$, $s_2$ pour $x_2$, etc., dans le système linéaire, on obtient une égalité. L'ensemble des solutions du système est l'ensemble de tous ces $p$-uplets.

Exemple 5.
Le système
$$\begin{cases} x_1 - 3x_2 + x_3 = 1 \\ -2x_1 + 4x_2 - 3x_3 = 9 \end{cases}$$
admet comme solution $(-18, -6, 1)$, c'est-à-dire
$$x_1 = -18, \qquad x_2 = -6, \qquad x_3 = 1.$$
Par contre, $(7, 2, 0)$ ne satisfait que la première équation. Ce n'est donc pas une solution du système.
En règle générale, on s'attache à déterminer l'ensemble des solutions d'un système linéaire. C'est ce que l'on appelle résoudre le système linéaire. Ceci amène à poser la définition suivante.

Définition 4.
On dit que deux systèmes linéaires sont équivalents s'ils ont le même ensemble de solutions.

À partir de là, le jeu pour résoudre un système linéaire donné consistera à le transformer en un système équivalent dont la résolution sera plus simple que celle du système de départ. Nous verrons plus loin comment procéder de façon systématique pour arriver à ce but.

## L7 p. 6
2.2. Différents types de systèmes

Voici un résultat théorique important pour les systèmes linéaires.

Théorème 1.
Un système d'équations linéaires n'a soit aucune solution, soit une seule solution, soit une infinité de solutions.

En particulier, si vous trouvez 2 solutions différentes à un système linéaire, alors c'est que vous pouvez en trouver une infinité ! Un système linéaire qui n'a aucune solution est dit incompatible. La preuve de ce théorème sera vue dans un chapitre ultérieur (« Matrices »).

2.3. Systèmes homogènes

Un cas particulier important est celui des systèmes homogènes, pour lesquels $b_1 = b_2 = \cdots = b_n = 0$, c'est-à-dire dont le second membre est nul. De tels systèmes sont toujours compatibles car ils admettent toujours la solution $s_1 = s_2 = \cdots = s_p = 0$. Cette solution est appelée solution triviale. Géométriquement, dans le cas $2\times 2$, un système homogène correspond à deux droites qui passent par l'origine, $(0,0)$ étant donc toujours solution.

Mini-exercices.
1. Écrire un système linéaire de 4 équations et 3 inconnues qui n'a aucune solution. Idem avec une infinité de solution. Idem avec une solution unique.
2. Résoudre le système à $n$ équations et $n$ inconnues dont les équations sont $(L_i) : x_i - x_{i+1} = 1$ pour $i = 1,\dots,n-1$ et $(L_n) : x_n = 1$.
3. Résoudre les systèmes suivants :
$$\begin{cases} x_1 + 2x_2 + 3x_3 + 4x_4 = 0 \\ x_2 + 2x_3 + 3x_4 = 9 \\ x_3 + 2x_4 = 0 \end{cases} \quad \begin{cases} x_1 + 2x_2 + 3x_3 = 1 \\ x_1 + x_2 + x_3 = 2 \\ x_1 - x_2 + x_3 = 3 \end{cases} \quad \begin{cases} x_1 + x_2 = 1 \\ x_2 + x_3 = 2 \\ x_3 + x_4 = 3 \\ x_1 + 2x_2 + 2x_3 + x_4 = 0 \end{cases}$$
4. Montrer que si un système linéaire homogène a une solution $(x_1,\dots,x_p) \neq (0,\dots,0)$, alors il admet une infinité de solutions.

3. Résolution par la méthode du pivot de Gauss

3.1. Systèmes échelonnés

Définition 5.
Un système est échelonné si :
- le nombre de coefficients nuls commençant une ligne croît strictement ligne après ligne.

Il est échelonné réduit si en plus :
- le premier coefficient non nul d'une ligne vaut 1 ;
- et c'est le seul élément non nul de sa colonne.

Exemple 6.
- $\begin{cases} 2x_1 + 3x_2 + 2x_3 - x_4 = 5 \\ -x_2 - 2x_3 = 4 \\ 3x_4 = 1 \end{cases}$ est échelonné (mais pas réduit).
- $\begin{cases} 2x_1 + 3x_2 + 2x_3 - x_4 = 5 \\ -2x_3 = 4 \\ x_3 + x_4 = 1 \end{cases}$ n'est pas échelonné (la dernière ligne commence avec la même variable que la ligne au-dessus).

Il se trouve que les systèmes linéaires sous une forme échelonnée réduite sont particulièrement simples à résoudre.

## L7 p. 7
Exemple 7.
Le système linéaire suivant à 3 équations et 4 inconnues est échelonné et réduit.
$$\begin{cases} x_1 + 2x_3 = 25 \\ x_2 - 2x_3 = 16 \\ x_4 = 1 \end{cases}$$
Ce système se résout trivialement en
$$\begin{cases} x_1 = 25 - 2x_3 \\ x_2 = 16 + 2x_3 \\ x_4 = 1. \end{cases}$$
En d'autres termes, pour toute valeur de $x_3$ réelle, les valeurs de $x_1$, $x_2$ et $x_4$ calculées ci-dessus fournissent une solution du système, et on les a ainsi toutes obtenues. On peut donc décrire entièrement l'ensemble des solutions :
$$\mathcal S = \left\{ (25-2x_3, 16+2x_3, x_3, 1) \mid x_3 \in \mathbb R \right\}.$$

3.2. Opérations sur les équations d'un système

Nous allons utiliser trois opérations élémentaires sur les équations (c'est-à-dire sur les lignes) qui sont :
1. $L_i \leftarrow \lambda L_i$ avec $\lambda \neq 0$ : on peut multiplier une équation par un réel non nul.
2. $L_i \leftarrow L_i + \lambda L_j$ avec $\lambda \in \mathbb R$ (et $j \neq i$) : on peut ajouter à l'équation $L_i$ un multiple d'une autre équation $L_j$.
3. $L_i \leftrightarrow L_j$ : on peut échanger deux équations.

Ces trois opérations élémentaires ne changent pas les solutions d'un système linéaire ; autrement dit ces opérations transforment un système linéaire en un système linéaire équivalent.

Exemple 8.
Utilisons ces opérations élémentaires pour résoudre le système suivant.
$$\begin{cases} x + y + 7z = -1 & (L_1) \\ 2x - y + 5z = -5 & (L_2) \\ -x - 3y - 9z = -5 & (L_3) \end{cases}$$
Commençons par l'opération $L_2 \leftarrow L_2 - 2L_1$ : on soustrait à la deuxième équation deux fois la première équation. On obtient un système équivalent avec une nouvelle deuxième ligne (plus simple) :
$$\begin{cases} x + y + 7z = -1 \\ -3y - 9z = -3 & L_2 \leftarrow L_2 - 2L_1 \\ -x - 3y - 9z = -5 \end{cases}$$
Puis $L_3 \leftarrow L_3 + L_1$ :
$$\begin{cases} x + y + 7z = -1 \\ -3y - 9z = -3 \\ -2y - 2z = -6 & L_3 \leftarrow L_3 + L_1 \end{cases}$$
On continue pour faire apparaître un coefficient 1 en tête de la deuxième ligne ; pour cela on divise la ligne $L_2$ par $-3$ :
$$\begin{cases} x + y + 7z = -1 \\ y + 3z = 1 & L_2 \leftarrow -\frac13 L_2 \\ -2y - 2z = -6 \end{cases}$$
On continue ainsi
$$\begin{cases} x + y + 7z = -1 \\ y + 3z = 1 \\ 4z = -4 & L_3 \leftarrow L_3 + 2L_2 \end{cases} \qquad \begin{cases} x + y + 7z = -1 \\ y + 3z = 1 \\ z = -1 & L_3 \leftarrow \frac14 L_3 \end{cases}$$
$$\begin{cases} x + y + 7z = -1 \\ y = 4 & L_2 \leftarrow L_2 - 3L_3 \\ z = -1 \end{cases} \qquad \begin{cases} x + y = 6 & L_1 \leftarrow L_1 - 7L_3 \\ y = 4 \\ z = -1 \end{cases}$$
On aboutit à un système réduit et échelonné :
$$\begin{cases} x = 2 & L_1 \leftarrow L_1 - L_2 \\ y = 4 \\ z = -1 \end{cases}$$

## L7 p. 8
On obtient ainsi $x = 2$, $y = 4$ et $z = -1$ et l'unique solution du système est $(2, 4, -1)$.
La méthode utilisée pour cet exemple est reprise et généralisée dans le paragraphe suivant.

3.3. Méthode du pivot de Gauss

La méthode du pivot de Gauss permet de trouver les solutions de n'importe quel système linéaire. Nous allons décrire cet algorithme sur un exemple. Il s'agit d'une description précise d'une suite d'opérations à effectuer, qui dépendent de la situation et d'un ordre précis. Ce processus aboutit toujours (et en plus assez rapidement) à un système échelonné puis réduit, qui conduit immédiatement aux solutions du système.

Partie A. Passage à une forme échelonnée.
Soit le système suivant à résoudre :
$$\begin{cases} -x_2 + 2x_3 + 13x_4 = 5 \\ x_1 - 2x_2 + 3x_3 + 17x_4 = 4 \\ -x_1 + 3x_2 - 3x_3 - 20x_4 = -1 \end{cases}$$
Pour appliquer la méthode du pivot de Gauss, il faut d'abord que le premier coefficient de la première ligne soit non nul. Comme ce n'est pas le cas ici, on échange les deux premières lignes par l'opération élémentaire $L_1 \leftrightarrow L_2$ :
$$\begin{cases} x_1 - 2x_2 + 3x_3 + 17x_4 = 4 & L_1 \leftrightarrow L_2 \\ -x_2 + 2x_3 + 13x_4 = 5 \\ -x_1 + 3x_2 - 3x_3 - 20x_4 = -1 \end{cases}$$
Nous avons déjà un coefficient 1 devant le $x_1$ de la première ligne. On dit que nous avons un pivot en position $(1,1)$ (première ligne, première colonne). Ce pivot sert de base pour éliminer tous les autres termes sur la même colonne.
Il n'y a pas de terme $x_1$ sur le deuxième ligne. Faisons disparaître le terme $x_1$ de la troisième ligne ; pour cela on fait l'opération élémentaire $L_3 \leftarrow L_3 + L_1$ :
$$\begin{cases} x_1 - 2x_2 + 3x_3 + 17x_4 = 4 \\ -x_2 + 2x_3 + 13x_4 = 5 \\ x_2 - 3x_4 = 3 & L_3 \leftarrow L_3 + L_1 \end{cases}$$
On change le signe de la seconde ligne ($L_2 \leftarrow -L_2$) pour faire apparaître 1 au coefficient du pivot $(2,2)$ (deuxième ligne, deuxième colonne) :
$$\begin{cases} x_1 - 2x_2 + 3x_3 + 17x_4 = 4 \\ x_2 - 2x_3 - 13x_4 = -5 & L_2 \leftarrow -L_2 \\ x_2 - 3x_4 = 3 \end{cases}$$
On fait disparaître le terme $x_2$ de la troisième ligne, puis on fait apparaître un coefficient 1 pour le pivot de la position $(3,3)$ :
$$\begin{cases} x_1 - 2x_2 + 3x_3 + 17x_4 = 4 \\ x_2 - 2x_3 - 13x_4 = -5 \\ 2x_3 + 10x_4 = 8 & L_3 \leftarrow L_3 - L_2 \end{cases}$$
$$\begin{cases} x_1 - 2x_2 + 3x_3 + 17x_4 = 4 \\ x_2 - 2x_3 - 13x_4 = -5 \\ x_3 + 5x_4 = 4 & L_3 \leftarrow \frac12 L_3 \end{cases}$$
Le système est maintenant sous forme échelonnée.

Partie B. Passage à une forme réduite.
Il reste à le mettre sous la forme échelonnée réduite. Pour cela, on ajoute à une ligne des multiples adéquats des lignes situées au-dessous d'elle, en allant du bas à droite vers le haut à gauche.
On fait apparaître des 0 sur la troisième colonne en utilisant le pivot de la troisième ligne :
$$\begin{cases} x_1 - 2x_2 + 3x_3 + 17x_4 = 4 \\ x_2 - 3x_4 = 3 & L_2 \leftarrow L_2 + 2L_3 \\ x_3 + 5x_4 = 4 \end{cases}$$
$$\begin{cases} x_1 - 2x_2 \quad 2x_4 = -8 & L_1 \leftarrow L_1 - 3L_3 \\ x_2 - 3x_4 = 3 \\ x_3 + 5x_4 = 4 \end{cases}$$

## L7 p. 9
On fait apparaître des 0 sur la deuxième colonne (en utilisant le pivot de la deuxième ligne) :
$$\begin{cases} x_1 - 4x_4 = -2 & L_1 \leftarrow L_1 + 2L_2 \\ x_2 - 3x_4 = 3 \\ x_3 + 5x_4 = 4 \end{cases}$$
Le système est sous forme échelonnée réduite.

Partie C. Solutions. Le système est maintenant très simple à résoudre. En choisissant $x_4$ comme variable libre, on peut exprimer $x_1, x_2, x_3$ en fonction de $x_4$ :
$$x_1 = 4x_4 - 2, \quad x_2 = 3x_4 + 3, \quad x_3 = -5x_4 + 4.$$
Ce qui permet d'obtenir toutes les solutions du système :
$$\mathcal S = \left\{ (4x_4-2, 3x_4+3, -5x_4+4, x_4) \mid x_4 \in \mathbb R \right\}.$$

3.4. Systèmes homogènes

Le fait que l'on puisse toujours se ramener à un système échelonné réduit implique le résultat suivant :

Théorème 2.
Tout système homogène d'équations linéaires dont le nombre d'inconnues est strictement plus grand que le nombre d'équations a une infinité de solutions.

Exemple 9.
Considérons le système homogène
$$\begin{cases} 3x_1 + 3x_2 - 2x_3 - x_5 = 0 \\ -x_1 - x_2 + x_3 + 3x_4 + x_5 = 0 \\ 2x_1 + 2x_2 - x_3 + 2x_4 + 2x_5 = 0 \\ x_3 + 8x_4 + 4x_5 = 0. \end{cases}$$
Sa forme échelonnée réduite est
$$\begin{cases} x_1 + x_2 + 13x_5 = 0 \\ x_3 + 20x_5 = 0 \\ x_4 - 2x_5 = 0. \end{cases}$$
On pose comme variables libres $x_2$ et $x_5$ pour avoir
$$x_1 = -x_2 - 13x_5, \qquad x_3 = -20x_5, \qquad x_4 = 2x_5,$$
et l'ensemble des solutions :
$$\mathcal S = \left\{ (-x_2-13x_5, x_2, -20x_5, 2x_5, x_5) \mid x_2, x_5 \in \mathbb R \right\}$$
qui est bien infini.

Mini-exercices.
1. Écrire un système linéaire à 4 équations et 5 inconnues qui soit échelonné mais pas réduit. Idem avec échelonné, non réduit, dont tous les coefficients sont 0 ou +1. Idem avec échelonné et réduit.
2. Résoudre les systèmes échelonnés suivants :
$$\begin{cases} 2x_1 - x_2 + x_4 = 1 \\ x_2 + x_3 - 2x_4 = 3 \\ 2x_3 + x_4 = 4 \\ x_4 = -2 \end{cases}$$
$$\begin{cases} x_1 + x_2 + x_4 = 0 \\ x_2 + x_3 = 0 \\ 2x_3 + x_4 = 0 \end{cases}$$
$$\begin{cases} x_1 + 2x_2 + x_4 = 0 \\ 2x_3 - 3x_4 = 0 \end{cases}$$
3. Si l'on passe d'un système $(S)$ par une des trois opérations élémentaires à un système $(S')$, alors quelle opération permet de passer de $(S')$ à $(S)$ ?
