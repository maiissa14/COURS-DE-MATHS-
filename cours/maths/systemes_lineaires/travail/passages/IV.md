# Partie IV : lignes du tableau

| R87 | Résoudre un système à second membre paramétré (méthode 5.5) | méthode | L2:p7 | IV.A.1 | garder L2 |  |
| R88 | Système 3×3 à second membre (a, b, c) | exemple | L2:p8 | IV.A.1 | garder L2 |  |
| R89 | Système 2×2 de second membre (t, t^2) (mini-exercice 2) et système 3×3 selon a et b (mini-exercice 5) | exercice sans correction | L3:p4,L3:p10 | IV.A.1 | garder L3 en Annexe B ; sans correction : à signaler |  |
| R90 | Paramètres au premier membre : retarder la discussion | remarque | L2:p8 | IV.A.2 | garder L2 |  |
| R91 | Résoudre un système à coefficients paramétrés (méthode 5.6) | méthode | L2:p8 | IV.A.2 | garder L2 |  |
| R92 | Système homogène (S_m) | exemple | L2:p8-9 | IV.A.2 | garder L2 |  |
| R93 | Deux systèmes 2×2 à discuter selon t (mini-exercice 3) | exercice sans correction | L3:p4 | IV.A.2 | garder L3 en Annexe B ; sans correction : à signaler |  |
| R94 | Équation d'une droite du plan | propriété | L3:p1 | IV.B.1 | garder L3 |  |
| R95 | Équation d'un plan de l'espace | propriété | L3:p2 | IV.B.1 | garder L3 |  |
| R96 | Droite du plan : point et vecteur directeur | définition | L2:p10 | IV.B.2 | garder L2 |  |
| R97 | Droite de l'espace : point et vecteur directeur | définition | L2:p10 | IV.B.2 | garder L2 ; énoncé à compléter : vecteur directeur non nul (dit pour la droite du plan et dans la méthode 5.7) |  |
| R98 | Plan de l'espace : point et deux vecteurs directeurs non colinéaires | définition | L2:p10 | IV.B.2 | garder L2 |  |
| R99 | Systèmes d'équations paramétriques d'une droite du plan, d'une droite de l'espace, d'un plan | propriété | L2:p10 | IV.B.2 | garder L2 |  |
| R100 | Passer des équations paramétriques aux équations cartésiennes (méthode 5.7) | méthode | L2:p10 | IV.B.3 | garder L2 |  |
| R101 | Plan passant par trois points : équation cartésienne | exemple | L2:p10-11 | IV.B.3 | garder L2 |  |
| R102 | Intersection de deux droites du plan : trois cas | propriété | L3:p1,L3:p2 | IV.C.1 | garder L3 ; énoncé à compléter : cas 2 « parallèles et distinctes » (déduit du cas 3) |  |
| R103 | Droites sécantes, parallèles, confondues | figure | L3:p2 | IV.C.1 | garder L3 ; figure à extraire |  |
| R104 | Système homogène 2×2 : deux droites passant par l'origine | remarque | L3:p6 | IV.C.1 | garder L3 |  |
| R105 | Intersection de deux plans : trois cas | propriété | L3:p2 | IV.C.2 | garder L3 |  |
| R106 | Deux plans : aucune ou une infinité de solutions ; plans confondus et droite commune à distinguer | remarque | L3:p3 | IV.C.2 | garder L3 (sans le renvoi aux « chapitres suivants ») |  |
| R107 | Déterminer l'intersection de deux plans (méthode 5.8) | méthode | L2:p11 | IV.C.2 | garder L2 |  |
| R108 | Trois systèmes de 2 équations à 3 inconnues : plans parallèles, confondus, sécants (exemple 1 de L3) | exemple | L3:p2-3 | IV.C.2 | garder L3 |  |
| R109 | Intersection de deux plans donnés par leurs équations | exemple | L2:p11 | IV.C.2 | garder L2 ; point A renommé N (A désigne déjà un autre point dans R101) |  |
| R110 | Trois plans peuvent se couper en un seul point | remarque | L3:p3 | IV.C.2 | garder L3 |  |
| R111 | Déterminer l'intersection d'une droite et d'un plan (méthode 5.9) | méthode | L2:p11 | IV.C.3 | garder L2 ; aucun exemple dans les sources |  |

# Passages sources

## L2 p. 7
**Méthode 5.4 — Comment résoudre un système d'équations linéaires**
Des opérations élémentaires *évidentes* sur les lignes permettent-elles de trouver un système équivalent beaucoup plus simple ? Sinon, dans tous les cas, la résolution de $(S)$ s'effectue en deux étapes :
1. La **méthode du pivot de Gauss** (**méthode 5.3**) permet de se ramener par opérations élémentaires sur les lignes à un système échelonné, $(S)$.
2. On résout alors $(S)$ à l'aide de la **méthode 5.2** .

**Exemple :** on considère le système de 4 équations à 3 inconnues
$$(S)\left\{\begin{array}{ll}x+2y-3z=4&(L_1)\\ x+3y+z=11&(L_2)\\ 2x+5y-4z=13&(L_3)\\ 4x+11y=37&(L_4)\end{array}\right..$$
Résolvons $(S)$ à l'aide de la méthode du pivot de Gauss.
1.
$$(S)\iff\left\{\begin{array}{l|l}x+2y-3z=4&L_1\\ x+3y+z=11&L_2\\ 2x+5y-4z=13&L_3\\ 4x+11y=37&L_4\end{array}\right.\iff\left\{\begin{array}{l|l}\boldsymbol{1}x+2y-3z=4&\\ \boldsymbol{1}y+4z=7&L_2\leftarrow L_2-L_1\\ y+2z=5&L_3\leftarrow L_3-2L_1\\ 3y+12z=21&L_4\leftarrow L_4-4L_1\end{array}\right.$$
$$\iff\left\{\begin{array}{l|l}\boldsymbol{1}x+2y-3z=4&\\ \boldsymbol{1}y+4z=7&\\ \boldsymbol{1}z=1&L_3\leftarrow(1/2)(L_2-L_3)\\ 0=0&L_4\leftarrow L_4-3L_2\end{array}\right.$$
2. Ainsi, $(S)$ est équivalent à un système échelonné compatible de rang 3. Par remontée, il vient :
$$(S)\iff\left\{\begin{array}{l}x+2y-3z=4\\ y+4z=7\\ z=1\end{array}\right.\iff\left\{\begin{array}{l}x=1\\ y=3\\ z=1\end{array}\right.$$
Par conséquent, $(S)$ admet pour unique solution le triplet $(1,3,1)$.

**Mise en œuvre : exercice 5.1, exercice 5.3**.

## Résoudre et discuter un système d'équations linéaires à paramètres

### Lorsque les paramètres apparaissent au second membre

**Méthode 5.5 — Comment résoudre un système à second membre paramétré**
1. On applique à la lettre la **méthode 5.3** pour se ramener à un système échelonné.
2. Ensuite la **méthode 5.2** permet de guider la discussion.
   - Si $r=n$, alors le système a une solution unique si $n=p$ ou une infinité de solutions si $n<p$. Ces solutions dépendent des valeurs des paramètres.
   - Si $r<n$, il y a $n-r$ équations de compatibilités $b_{r+1}=0,\dots,b_n=0$. Comme les seconds membres $b_i$ dépendent des paramètres, il convient de discuter sur la valeur des paramètres. $(S)$ n'a de solutions que si les relations de compatibilité sont vérifées, donc pour certaines valeurs des paramètres.

## L2 p. 8
**Exemple :** soit $(S)\left\{\begin{array}{l}x-3y+7z=a\\ x+2y-3z=b\\ 7x+4y-z=c\end{array}\right.$, où $a,b$ et $c$ sont trois paramètres réels.

1. On commence par échelonner le système $(S)$
$$(S)\iff\left\{\begin{array}{l|l}\boldsymbol{1}x-3y+7z=a&L_1\\ x+2y-3z=b&L_2\\ 7x+4y-z=c&L_3\end{array}\right.$$
$$\iff\left\{\begin{array}{l|l}\boldsymbol{1}x-3y+7z=a&L_1\\ 5y-10z=-a+b&L_2\leftarrow L_2-L_1\\ 25y-50z=-7a+c&L_3\leftarrow L_3-7L_1\end{array}\right.$$
$$\iff\left\{\begin{array}{l|l}\boldsymbol{1}x-3y+7z=a&L_1\\ \boldsymbol{1}y-2z=-a/5+b/5&L_2\leftarrow\frac15 L_2\\ 0z=-2a-5b+c&L_3\leftarrow L_3-5L_2\end{array}\right.$$
$$\iff\left\{\begin{array}{l|l}\boldsymbol{1}x+z=2a/5+3b/5&L_1\leftarrow L_1+3L_2\\ \boldsymbol{1}y-2z=-a/5+b/5&L_2\\ 0z=-2a-5b+c&L_3\end{array}\right.$$
2. D'où la discussion suivante :
- Si $-2a-5b+c\neq0$, le système (de rang $r=2<n=3$) n'a pas de solution.
- Si $-2a-5b+c=0$, le système (toujours de rang $r=2$) a une infinité de solutions. La variable $z$ devient une inconnue auxiliaire. L'ensemble des solutions est
$$\mathcal{S}=\{(-z+\tfrac25 a+\tfrac35 b,\ 2z-\tfrac15 a+\tfrac15 b,\ z),\ z\in\mathbb{R}\}.$$

**Mise en œuvre : exercice 5.4**.

### Lorsque les paramètres apparaissent au premier membre

Dans ce cas, il y a parfois des situations où l'on ne peut être certain de la non nullité des coefficients. Nous serons donc contraints de discuter plusieurs cas. La bonne méthode c'est de retarder au maximum cette discussion.

**Méthode 5.6 — Comment résoudre un système à coefficients paramétrés**
1. Par opérations élémentaires sur les lignes du système, on triangularise le système. À la différence du pivot de Gauss, il se peut que les coefficients de la diagonale principale s'annulent pour certaines valeurs du (des) paramètre(s).
2. On distingue plusieurs cas pour les valeurs des paramètres suivant qu'elles annulent, ou pas, les coefficients de la diagonale principale.

**Exemple :** résolvons le système homogène $(S_m)\left\{\begin{array}{rcl}(1-m)x+2y-z&=&0\\ -2x-(3+m)y+3z&=&0\\ x+y-(2+m)z&=&0\end{array}\right.$.

## L2 p. 9
1. On triangularise le système.
$$(S_m)\iff\left\{\begin{array}{l|l}(1-m)x+2y-z=0&L_1\\ -2x-(3+m)y+3z=0&L_2\\ x+y-(2+m)z=0&L_3\end{array}\right.$$
$$\iff\left\{\begin{array}{l|l}x+y-(2+m)z=0&L_1\leftrightarrow L_3\\ -2x-(3+m)y+3z=0&L_2\\ (1-m)x+2y-z=0&L_1\leftrightarrow L_1\end{array}\right.$$
$$\iff\left\{\begin{array}{l|l}x+y-(2+m)z=0&L_1\\ -(1+m)y-(1+2m)z=0&L_2\leftarrow L_2+2L_1\\ (1+m)y+(1-m-m^2)z=0&L_3\leftarrow L_3+(m-1)L_1\end{array}\right.$$
$$(S_m)\iff\left\{\begin{array}{l|l}x+y-(2+m)z=0&L_1\\ -(1+m)y-(1+2m)z=0&L_2\\ -(m^2+3m)z=0&L_3\leftarrow L_3+L_2\end{array}\right.$$
2. Ce dernier système est triangulaire, il est temps de rentrer dans la discussion.

- Si $m+1\neq0$, c'est-à-dire si $m\neq-1$, on fait les opérations : $L_2\leftarrow\dfrac{1}{-1-m}L_2$ et $L_1\leftarrow L_1-L_2$, ce qui donne :
$$(S_m)\iff\left\{\begin{array}{l}x-(3+5m+m^2)/(1+m)z=0\\ y+(1+2m)/(1+m)z=0\\ -(3m+m^2)z=0\end{array}\right.$$
- Si $m\in\{-3,0\}$, la dernière équation disparaît et $(S_m)$ est de rang 2. Notons $\mathcal{S}_m$ l'ensemble des solutions de $(S_m)$. On a alors :
$$\mathcal{S}_m=\left\{\left(\frac{3+5m+m^2}{1+m}z,\ \frac{-1-2m}{1+m}z,\ z\right),\ z\in\mathbb{R}\right\}.$$
- Si $m\notin\{-3,-1,0\}$, $(S_m)$ est de rang 3, il n'y a plus d'inconnue auxiliaire et la dernière équation donne $z=0$. Puis, en remontant, on a $y=0$ et $x=0$.
$$\mathcal{S}_m=\{(0,0,0)\}.$$
- Finalement, si $m=-1$, on a :
$$(S_{-1})\iff\left\{\begin{array}{l}x+y-z=0\\ z=0\\ 2z=0\end{array}\right.\iff\left\{\begin{array}{l}x+y-z=0\\ z=0\\ 0=0\end{array}\right.$$
Ce système est échelonné et de rang 2. On a $z=0$ et $x=-y$ ce qui donne :
$$\mathcal{S}_{-1}=\{(-y,y,0),\ y\in\mathbb{R}\}.$$
On a encore une infinité de solutions.

**Mise en œuvre : exercice 5.5, exercice 5.6**.

## L2 p. 10
## Intersections en géométrie du plan et de l'espace

Cette partie est essentiellement basée sur des souvenirs de Terminale, mis au service de la résolution de systèmes linéaires.

- Dans le plan, une droite $\mathcal{D}$ passant par $M_0(x_0,y_0)$ et de vecteur directeur (non nul) $\vec u(\alpha,\beta)$ est l'ensemble des points $M(x,y)$ tels que : $\exists t\in\mathbb{R}$, $\overrightarrow{M_0M}=t\vec u$, que l'on peut écrire aussi : $M=M_0+t\vec u$.
- Dans l'espace, une droite $\mathcal{D}$ passant par $M_0(x_0,y_0,z_0)$ et de vecteur directeur $\vec u(\alpha,\beta,\gamma)$ est l'ensemble des points $M(x,y,z)$ tels que : $\exists t\in\mathbb{R}$, $\overrightarrow{M_0M}=t\vec u$, que l'on peut écrire aussi : $M=M_0+t\vec u$.
- Dans l'espace, un plan $\mathcal{P}$ passant par $M_0(x_0,y_0,z_0)$ et de couple de vecteurs directeurs (non colinéaires) $\vec u_1(\alpha_1,\beta_1,\gamma_1),\vec u_2(\alpha_2,\beta_2,\gamma_2)$ est l'ensemble des points $M(x,y,z)$ tels que $\exists(t_1,t_2)\in\mathbb{R}^2$, $\overrightarrow{M_0M}=t_1\vec u_1+t_2\vec u_2$.

En traduisant ces égalités vectorielles en coordonnées, on obtient les

**Systèmes d'équations paramétriques**

- d'une droite du plan : $\left\{\begin{array}{l}x=x_0+\alpha t\\ y=y_0+\beta t\end{array}\right.$
- d'une droite de l'espace : $\left\{\begin{array}{l}x=x_0+\alpha t\\ y=y_0+\beta t\\ z=z_0+\gamma t\end{array}\right.$
- d'un plan de l'espace : $\left\{\begin{array}{l}x=x_0+t_1\alpha_1+t_2\alpha_2\\ y=y_0+t_1\beta_1+t_2\beta_2\\ z=z_0+t_1\gamma_1+t_2\gamma_2\end{array}\right.$

**Méthode 5.7 — Comment passer des équations paramétriques aux cartésiennes**
Qu'il s'agisse d'une droite du plan ou de l'espace, ou bien d'un plan de l'espace, la méthode générale est la même :
1. On considère le(s) paramètre(s) $t$ (ou $t_1,t_2$) comme inconnue(s) du système d'équations paramétriques.
2. On échelonne le système d'inconnue(s) $t$ (ou $t_1,t_2$) à l'aide de la **méthode 5.3**.
- Pour une droite du plan, comme le vecteur directeur est non nul, le système est de rang 1, il admet donc une équation de compatibilité : c'est l'équation cartésienne de $\mathcal{D}$ !
- Pour une droite de l'espace, comme le vecteur directeur est non nul, le système est de rang 1, il admet donc deux équations de compatibilité : c'est le système d'équations cartésiennes de $\mathcal{D}$ !
- Pour un plan de l'espace, comme les vecteurs directeurs sont non colinéaires, le système est de rang 2, il admet donc une équation de compatibilité : c'est l'équation cartésienne de $\mathcal{P}$ !

**Exemple :** on considère dans l'espace les trois points : $A(-1,2,1)$, $B(1,-6,-1)$, $C(2,2,2)$.
Vérifions d'abord que les points $A,B$ et $C$ définissent un plan $\mathcal{P}$. Les vecteurs $\overrightarrow{AB}(2,-8,-2)$ et $\overrightarrow{AC}(3,0,1)$ ne sont pas colinéaires car leurs coordonnées ne sont pas proportionnelles. Les points $A,B,C$ n'étant pas alignés, définissent bien un plan $\mathcal{P}$. Un repère de $\mathcal{P}$ est $(A,\overrightarrow{AB},\overrightarrow{AC})$, et par conséquent un point $M(x,y,z)$ appartient à $\mathcal{P}$ si et seulement s'il existe des réels $t_1$ et $t_2$ tels que $\overrightarrow{AM}=t_1\overrightarrow{AB}+t_2\overrightarrow{AC}$.

## L2 p. 11
1. $\mathcal{P}$ a donc pour système d'équations paramétriques $(S)\left\{\begin{array}{l}x=-1+2t_1+3t_2\\ y=2-8t_1\\ z=1-2t_1+t_2\end{array}\right..$
2. On échelonne ce système d'inconnues $t_1$ et $t_2$ par la méthode du **pivot de Gauss**. Il vient
$$\left\{\begin{array}{l|l}2t_1+3t_2=x+1&(L_1)\\ 8t_1=2-y&(L_2)\\ 2t_1-t_2=1-z&(L_3)\end{array}\right.\iff\left\{\begin{array}{l|l}\boldsymbol{8}t_1=2-y&L_1\leftarrow L_2\\ 12t_2=4x+y+2&L_2\leftarrow 4L_1-L_2\\ 4t_2=-2-y+4z&L_3\leftarrow L_2-4L_3\end{array}\right.$$
$$\iff\left\{\begin{array}{l|l}\boldsymbol{8}t_1=2-y&\\ \boldsymbol{12}t_2=4x+y+2&\\ 0=4x+4y-12z+8&L_3\leftarrow L_2-3L_3\end{array}\right.$$
Ce système n'est compatible que si $x+y-3z+2=0$, c'est une équation du plan $\mathcal{P}$.

**Méthode 5.8 — Comment déterminer l'intersection de plans dans l'espace**
Supposons connues des équations cartésiennes de deux plans. Un point $M(x,y,z)$ appartient à l'intersection de ces plans si et seulement si ses coordonnées vérifient le système linéaire formé des deux équations cartésiennes. On échelonne ce système.
- S'il est de rang 2, l'intersection est une droite (on dit que les deux plans sont sécants).
- Sinon, (les plans sont parallèles) l'intersection est vide ou le plan commun.

**Exemple :** on sait qu'une équation du plan $\mathcal{P}$ de l'exemple précédent est $x+y-3z+2=0$. Soit le plan $\Pi$ d'équation $x-3y+z-4=0$. Les plans $\Pi$ et $\mathcal{P}$ sont-ils sécants ?
On échelonne le système $(S)\left\{\begin{array}{l}x+y-3z+2=0\\ x-3y+z-4=0\end{array}\right.$. On obtient $(S)\iff\left\{\begin{array}{l}x+y-3z+2=0\\ 4y-4z+6=0\end{array}\right.$.
Le système est de rang 2. $\Pi\cap\mathcal{P}$ est une droite, notée $\mathcal{D}$. Il y a une variable libre, $z$. On la passe au second membre et on résout par remontée.
$$(S)\iff\left\{\begin{array}{l}x=2z-\frac12\\ y=z-\frac32\end{array}\right.$$
On remarque que le point $A(\frac12,-1,\frac12)\in\mathcal{D}$ et que le vecteur $\vec u(2,1,1)$ dirige $\mathcal{D}$.

**Méthode 5.9 — Comment déterminer l'intersection d'une droite et d'un plan**
Supposons connues un système d'équations cartésiennes d'une droite $\mathcal{D}$ et une équation d'un plan $\mathcal{P}$. $M(x,y,z)$ appartient à $\mathcal{P}\cap\mathcal{D}$ si et seulement si ses coordonnées vérifient le système linéaire formé des trois équations. On échelonne ce système à l'aide de la **méthode 5.3** :
- S'il est de rang 3, l'intersection est un point.
- Sinon, l'intersection est l'ensemble vide ou la droite $\mathcal{D}$.

**Mise en œuvre : exercice 5.10**.

## L3 p. 1
# Systèmes linéaires

Vidéo ■ partie 1. Introduction aux systèmes d'équations linéaires
Vidéo ■ partie 2. Théorie des systèmes linéaires
Vidéo ■ partie 3. Résolution par la méthode du pivot de Gauss
Fiche d'exercices ♦ Systèmes d'équations linéaires

## 1. Introduction aux systèmes d'équations linéaires

L'algèbre linéaire est un outil essentiel pour toutes les branches des mathématiques, en particulier lorsqu'il s'agit de modéliser puis résoudre numériquement des problèmes issus de divers domaines : des sciences physiques ou mécaniques, des sciences du vivant, de la chimie, de l'économie, des sciences de l'ingénieur ...
Les systèmes linéaires interviennent à travers leurs applications dans de nombreux contextes, car ils forment la base calculatoire de l'algèbre linéaire. Ils permettent également de traiter une bonne partie de la théorie de l'algèbre linéaire en dimension finie. C'est pourquoi ce cours commence avec une étude des équations linéaires et de leur résolution.
Le but de ce chapitre est essentiellement pratique : il s'agit de résoudre des systèmes linéaires. La partie théorique sera revue et prouvée dans le chapitre « Matrices ».

### 1.1. Exemple : deux droites dans le plan

L'équation d'une droite dans le plan $(Oxy)$ s'écrit
$$ax+by=e$$
où $a,b$ et $e$ sont des paramètres réels, $a$ et $b$ n'étant pas simultanément nuls. Cette équation s'appelle **équation linéaire** dans les variables (ou inconnues) $x$ et $y$.
Par exemple, $2x+3y=6$ est une équation linéaire, alors que les équations suivantes ne sont pas des équations linéaires :
$$2x+y^2=1\quad\text{ou}\quad y=\sin(x)\quad\text{ou}\quad x=\sqrt y.$$
Considérons maintenant deux droites $D_1$ et $D_2$ et cherchons les points qui sont simultanément sur ces deux droites. Un point $(x,y)$ est dans l'intersection $D_1\cap D_2$ s'il est solution du système :
$$\left\{\begin{array}{rcl}ax+by&=&e\\ cx+dy&=&f\end{array}\right.\qquad(S)$$
Trois cas se présentent alors :
1. Les droites $D_1$ et $D_2$ se coupent en un seul point. Dans ce cas, illustré par la figure de gauche, le système $(S)$ a une seule solution.
2. Les droites $D_1$ et $D_2$ sont parallèles. Alors le système $(S)$ n'a pas de solution. La figure du centre illustre cette situation.
3. Les droites $D_1$ et $D_2$ sont confondues et, dans ce cas, le système $(S)$ a une infinité de solutions.

## L3 p. 2
[FIGURE : trois repères $(x,y)$ : $D_1$ et $D_2$ sécantes ; $D_1$ et $D_2$ parallèles ; $D_1=D_2$.]

Nous verrons plus loin que ces trois cas de figure (une seule solution, aucune solution, une infinité de solutions) sont les seuls cas qui peuvent se présenter pour n'importe quel système d'équations linéaires.

### 1.2. Résolution par substitution

Pour savoir s'il existe une ou plusieurs solutions à un système linéaire, et les calculer, une première méthode est la **substitution**. Par exemple pour le système :
$$\left\{\begin{array}{rcl}3x+2y&=&1\\ 2x-7y&=&-2\end{array}\right.\qquad(S)$$
Nous réécrivons la première ligne $3x+2y=1$ sous la forme $y=\frac12-\frac32x$. Et nous remplaçons (nous *substituons*) le $y$ de la seconde équation, par l'expression $\frac12-\frac32x$. Nous obtenons un système équivalent :
$$\left\{\begin{array}{rcl}y&=&\frac12-\frac32x\\ 2x-7(\frac12-\frac32x)&=&-2\end{array}\right.$$
La seconde équation est maintenant une expression qui ne contient que des $x$, et on peut la résoudre :
$$\left\{\begin{array}{rcl}y&=&\frac12-\frac32x\\ (2+7\times\frac32)x&=&-2+\frac72\end{array}\right.\iff\left\{\begin{array}{rcl}y&=&\frac12-\frac32x\\ x&=&\frac3{25}\end{array}\right.$$
Il ne reste plus qu'à remplacer dans la première ligne la valeur de $x$ obtenue :
$$\left\{\begin{array}{rcl}y&=&\frac8{25}\\ x&=&\frac3{25}\end{array}\right.$$
Le système $(S)$ admet donc une solution unique $(\frac3{25},\frac8{25})$. L'ensemble des solutions est donc
$$\mathcal{S}=\left\{\left(\frac3{25},\frac8{25}\right)\right\}.$$

### 1.3. Exemple : deux plans dans l'espace

Dans l'espace $(Oxyz)$, une équation linéaire est l'équation d'un plan :
$$ax+by+cz=d$$
(on suppose ici que $a$, $b$ et $c$ ne sont pas simultanément nuls).
L'intersection de deux plans dans l'espace correspond au système suivant à 2 équations et à 3 inconnues :
$$\left\{\begin{array}{rcl}ax+by+cz&=&d\\ a'x+b'y+c'z&=&d'\end{array}\right.$$
Trois cas se présentent alors :
- les plans sont parallèles (et distincts) et il n'y a alors aucune solution au système,
- les plans sont confondus et il y a une infinité de solutions au système,
- les plans se coupent en une droite et il y a une infinité de solutions.

**Exemple 1.**
1. Le système $\left\{\begin{array}{rcl}2x+3y-4z&=&7\\ 4x+6y-8z&=&-1\end{array}\right.$ n'a pas de solution. En effet, en divisant par 2 la seconde équation, on obtient le système équivalent : $\left\{\begin{array}{rcl}2x+3y-4z&=&7\\ 2x+3y-4z&=&-\frac12\end{array}\right.$. Les deux lignes sont clairement incompatibles : aucun $(x,y,z)$ ne peut vérifier à la fois $2x+3y-4z=7$ et $2x+3y-4z=-\frac12$. L'ensemble des solutions est donc $\mathcal{S}=\varnothing$.

## L3 p. 3
2. Pour le système $\left\{\begin{array}{rcl}2x+3y-4z&=&7\\ 4x+6y-8z&=&14\end{array}\right.$, les deux équations définissent le même plan ! Le système est donc équivalent à une seule équation : $2x+3y-4z=7$. Si on réécrit cette équation sous la forme $z=\frac12x+\frac34y-\frac74$, alors on peut décrire l'ensemble des solutions sous la forme : $\mathcal{S}=\{(x,y,\frac12x+\frac34y-\frac74)\mid x,y\in\mathbb{R}\}$.
3. Soit le système $\left\{\begin{array}{rcl}7x+2y-2z&=&1\\ 2x+3y+2z&=&1\end{array}\right.$. Par substitution :
$$\left\{\begin{array}{l}7x+2y-2z=1\\ 2x+3y+2z=1\end{array}\right.\iff\left\{\begin{array}{l}z=\frac72x+y-\frac12\\ 2x+3y+2(\frac72x+y-\frac12)=1\end{array}\right.$$
$$\iff\left\{\begin{array}{l}z=\frac72x+y-\frac12\\ 9x+5y=2\end{array}\right.\iff\left\{\begin{array}{l}z=\frac72x+y-\frac12\\ y=-\frac95x+\frac25\end{array}\right.\iff\left\{\begin{array}{l}z=\frac{17}{10}x-\frac1{10}\\ y=-\frac95x+\frac25\end{array}\right.$$
Pour décrire l'ensemble des solutions, on peut choisir $x$ comme paramètre :
$$\mathcal{S}=\left\{\left(x,-\frac95x+\frac25,\frac{17}{10}x-\frac1{10}\right)\mid x\in\mathbb{R}\right\}.$$
Géométriquement : nous avons trouvé une équation paramétrique de la droite définie par l'intersection de deux plans.

Du point de vue du nombre de solutions, nous constatons qu'il n'y a que deux possibilités, à savoir aucune solution ou une infinité de solutions. Mais les deux derniers cas ci-dessus sont néanmoins très différents géométriquement et il semblerait que dans le second cas (plans confondus), l'infinité de solutions soit plus grande que dans le troisième cas. Les chapitres suivants nous permettront de rendre rigoureuse cette impression.
Si on considère trois plans dans l'espace, une autre possibilité apparaît : il se peut que les trois plans s'intersectent en un seul point.

### 1.4. Résolution par la méthode de Cramer

On note $\begin{vmatrix}a&b\\ c&d\end{vmatrix}=ad-bc$ le **déterminant**. On considère le cas d'un système de 2 équations à 2 inconnues :
$$\left\{\begin{array}{rcl}ax+by&=&e\\ cx+dy&=&f\end{array}\right.$$
Si $ad-bc\neq0$, on trouve une unique solution dont les coordonnées $(x,y)$ sont :
$$x=\frac{\begin{vmatrix}e&b\\ f&d\end{vmatrix}}{\begin{vmatrix}a&b\\ c&d\end{vmatrix}}\qquad y=\frac{\begin{vmatrix}a&e\\ c&f\end{vmatrix}}{\begin{vmatrix}a&b\\ c&d\end{vmatrix}}$$
Notez que le dénominateur égale le déterminant pour les deux coordonnées et est donc non nul. Pour le numérateur de la première coordonnée $x$, on remplace la première colonne par le second membre ; pour la seconde coordonnée $y$, on remplace la seconde colonne par le second membre.

**Exemple 2.**
Résolvons le système $\left\{\begin{array}{rcl}tx-2y&=&1\\ 3x+ty&=&1\end{array}\right.$ suivant la valeur du paramètre $t\in\mathbb{R}$.
Le déterminant associé au système est $\begin{vmatrix}t&-2\\ 3&t\end{vmatrix}=t^2+6$ et ne s'annule jamais. Il existe donc une unique solution $(x,y)$ et elle vérifie :
$$x=\frac{\begin{vmatrix}1&-2\\ 1&t\end{vmatrix}}{t^2+6}=\frac{t+2}{t^2+6},\qquad y=\frac{\begin{vmatrix}t&1\\ 3&1\end{vmatrix}}{t^2+6}=\frac{t-3}{t^2+6}.$$
Pour chaque $t$, l'ensemble des solutions est $\mathcal{S}=\{(\frac{t+2}{t^2+6},\frac{t-3}{t^2+6})\}$.

### 1.5. Résolution par inversion de matrice

En termes matriciels, le système linéaire
$$\left\{\begin{array}{rcl}ax+by&=&e\\ cx+dy&=&f\end{array}\right.$$

## L3 p. 4
est équivalent à
$$AX=Y\quad\text{où}\quad A=\begin{pmatrix}a&b\\ c&d\end{pmatrix},\ X=\begin{pmatrix}x\\ y\end{pmatrix},\ Y=\begin{pmatrix}e\\ f\end{pmatrix}.$$
Si le déterminant de la matrice $A$ est non nul, c'est-à-dire si $ad-bc\neq0$, alors la matrice $A$ est inversible et
$$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\ -c&a\end{pmatrix}$$
et l'unique solution $X=\binom xy$ du système est donnée par
$$X=A^{-1}Y.$$

**Exemple 3.**
Résolvons le système $\left\{\begin{array}{rcl}x+y&=&1\\ x+t^2y&=&t\end{array}\right.$ suivant la valeur du paramètre $t\in\mathbb{R}$.
Le déterminant du système est $\begin{vmatrix}1&1\\ 1&t^2\end{vmatrix}=t^2-1$.
**Premier cas.** $t\neq+1$ **et** $t\neq-1$. Alors $t^2-1\neq0$. La matrice $A=\begin{pmatrix}1&1\\ 1&t^2\end{pmatrix}$ est inversible d'inverse $A^{-1}=\frac1{t^2-1}\begin{pmatrix}t^2&-1\\ -1&1\end{pmatrix}$. Et la solution $X=\binom xy$ est
$$X=A^{-1}Y=\frac1{t^2-1}\begin{pmatrix}t^2&-1\\ -1&1\end{pmatrix}\begin{pmatrix}1\\ t\end{pmatrix}=\frac1{t^2-1}\begin{pmatrix}t^2-t\\ t-1\end{pmatrix}=\begin{pmatrix}\frac t{t+1}\\ \frac1{t+1}\end{pmatrix}.$$
Pour chaque $t\neq\pm1$, l'ensemble des solutions est $\mathcal{S}=\{(\frac t{t+1},\frac1{t+1})\}$.
**Deuxième cas.** $t=+1$. Le système s'écrit alors : $\left\{\begin{array}{rcl}x+y&=&1\\ x+y&=&1\end{array}\right.$ et les deux équations sont identiques. Il y a une infinité de solutions : $\mathcal{S}=\{(x,1-x)\mid x\in\mathbb{R}\}$.
**Troisième cas.** $t=-1$. Le système s'écrit alors : $\left\{\begin{array}{rcl}x+y&=&1\\ x+y&=&-1\end{array}\right.$, les deux équations sont clairement incompatibles et donc $\mathcal{S}=\varnothing$.

**Mini-exercices.**
1. Tracer les droites d'équations $\left\{\begin{array}{rcl}x-2y&=&-1\\ -x+3y&=&3\end{array}\right.$ et résoudre le système linéaire de trois façons différentes : substitution, méthode de Cramer, inverse d'une matrice. Idem avec $\left\{\begin{array}{rcl}2x-y&=&4\\ 3x+3y&=&-5\end{array}\right.$.
2. Résoudre suivant la valeur du paramètre $t\in\mathbb{R}$ : $\left\{\begin{array}{rcl}4x-3y&=&t\\ 2x-y&=&t^2\end{array}\right.$.
3. Discuter et résoudre suivant la valeur du paramètre $t\in\mathbb{R}$ : $\left\{\begin{array}{rcl}tx-y&=&1\\ x+(t-2)y&=&-1\end{array}\right.$. Idem avec $\left\{\begin{array}{rcl}(t-1)x+y&=&1\\ 2x+ty&=&-1\end{array}\right.$.

## 2. Théorie des systèmes linéaires

### 2.1. Définitions

**Définition 1.**
On appelle **équation linéaire** dans les variables (ou **inconnues**) $x_1,\dots,x_p$ toute relation de la forme
$$a_1x_1+\cdots+a_px_p=b,\qquad(1)$$
où $a_1,\dots,a_p$ et $b$ sont des nombres réels donnés.

**Remarque.**
- Il importe d'insister ici sur le fait que ces équations linéaires sont *implicites*, c'est-à-dire qu'elles décrivent des relations entre les variables, mais ne donnent pas directement les valeurs que peuvent prendre les variables.
- *Résoudre* une équation signifie donc la rendre *explicite*, c'est-à-dire rendre plus apparentes les valeurs que les variables peuvent prendre.

## L3 p. 6
### 2.2. Différents types de systèmes

Voici un résultat théorique important pour les systèmes linéaires.

**Théorème 1.**
*Un système d'équations linéaires n'a soit aucune solution, soit une seule solution, soit une infinité de solutions.*

En particulier, si vous trouvez 2 solutions différentes à un système linéaire, alors c'est que vous pouvez en trouver une infinité ! Un système linéaire qui n'a aucune solution est dit **incompatible**. La preuve de ce théorème sera vue dans un chapitre ultérieur (« Matrices »).

### 2.3. Systèmes homogènes

Un cas particulier important est celui des **systèmes homogènes**, pour lesquels $b_1=b_2=\cdots=b_n=0$, c'est-à-dire dont le second membre est nul. De tels systèmes sont toujours compatibles car ils admettent toujours la solution $s_1=s_2=\cdots=s_p=0$. Cette solution est appelée *solution triviale*. Géométriquement, dans le cas $2\times2$, un système homogène correspond à deux droites qui passent par l'origine, $(0,0)$ étant donc toujours solution.

**Mini-exercices.**
1. Écrire un système linéaire de 4 équations et 3 inconnues qui n'a aucune solution. Idem avec une infinité de solution. Idem avec une solution unique.
2. Résoudre le système à $n$ équations et $n$ inconnues dont les équations sont $(L_i):x_i-x_{i+1}=1$ pour $i=1,\dots,n-1$ et $(L_n):x_n=1$.
3. Résoudre les systèmes suivants :
$$\left\{\begin{array}{rcl}x_1+2x_2+3x_3+4x_4&=&0\\ x_2+2x_3+3x_4&=&9\\ x_3+2x_4&=&0\end{array}\right.\quad\left\{\begin{array}{rcl}x_1+2x_2+3x_3&=&1\\ x_1+x_2+x_3&=&2\\ x_1-x_2+x_3&=&3\end{array}\right.\quad\left\{\begin{array}{rcl}x_1+x_2&=&1\\ x_2+x_3&=&2\\ x_3+x_4&=&3\\ x_1+2x_2+2x_3+x_4&=&0\end{array}\right.$$
4. Montrer que si un système linéaire *homogène* a une solution $(x_1,\dots,x_p)\neq(0,\dots,0)$, alors il admet une infinité de solutions.

## 3. Résolution par la méthode du pivot de Gauss

### 3.1. Systèmes échelonnés

**Définition 5.**
Un système est **échelonné** si :
- le nombre de coefficients nuls commençant une ligne croît strictement ligne après ligne.

Il est **échelonné réduit** si en plus :
- le premier coefficient non nul d'une ligne vaut 1 ;
- et c'est le seul élément non nul de sa colonne.

**Exemple 6.**
- $\left\{\begin{array}{rcl}2x_1+3x_2+2x_3-x_4&=&5\\ -x_2-2x_3&=&4\\ 3x_4&=&1\end{array}\right.$ est échelonné (mais pas réduit).
- $\left\{\begin{array}{rcl}2x_1+3x_2+2x_3-x_4&=&5\\ -2x_3&=&4\\ x_3+x_4&=&1\end{array}\right.$ n'est pas échelonné (la dernière ligne commence avec la même variable que la ligne au-dessus).

Il se trouve que les systèmes linéaires sous une forme échelonnée réduite sont particulièrement simples à résoudre.

## L3 p. 10
4. Résoudre les systèmes linéaires suivants par la méthode du pivot de Gauss :
$$\left\{\begin{array}{rcl}2x+y+z&=&3\\ x-y+3z&=&8\\ x+2y-z&=&-3\end{array}\right.$$
$$\left\{\begin{array}{rcl}2x_1+4x_2-6x_3-2x_4&=&2\\ 3x_1+6x_2-7x_3+4x_4&=&2\\ 5x_1+10x_2-11x_3+6x_4&=&3\end{array}\right.$$
5. Résoudre le système suivant, selon les valeurs de $a,b\in\mathbb{R}$ :
$$\left\{\begin{array}{rcl}x+y-z&=&a\\ -x+2z&=&b\\ 2y+2z&=&4\end{array}\right.$$

**Auteurs du chapitre**
- D'après un cours de Eva Bayer-Fluckiger, Philippe Chabloz, Lara Thomas de l'École Polytechnique Fédérale de Lausanne,
- et un cours de Sophie Chemla de l'université Pierre et Marie Curie, reprenant des parties d'un cours de H. Ledret et d'une équipe de l'université de Bordeaux animée par J. Queyrut,
- mixés et révisés par Arnaud Bodin, relu par Vianney Combet.
