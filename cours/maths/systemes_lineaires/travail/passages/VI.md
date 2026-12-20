# Partie VI : lignes du tableau

| R68 | Méthode : système à second membre paramétré | méthode | L2:p7 | VI.A | garder L2, Annexe C | |
| R69 | Exemple : système à paramètres a, b, c au second membre | exemple | L2:p8 | VI.A | garder L2, Annexe B | |
| R70 | Méthode : système à coefficients paramétrés (triangulariser, retarder la discussion) | méthode | L2:p8 | VI.A | garder L2, Annexe C | |
| R71 | Exemple : système homogène (S_m) discuté selon m | exemple | L2:p8-9 | VI.A | garder L2, Annexe B ; ERREUR E7 (L_1 ↔ L_1) | |
| R72 | Droite du plan, droite de l'espace, plan de l'espace définis par un point et un ou deux vecteurs directeurs | définition | L2:p10 | VI.B | garder L2 | |
| R73 | Systèmes d'équations paramétriques d'une droite du plan, d'une droite de l'espace, d'un plan de l'espace | propriété | L2:p10 | VI.B | garder L2 | |
| R74 | Méthode : passer des équations paramétriques aux équations cartésiennes | méthode | L2:p10 | VI.B | garder L2, Annexe C | |
| R75 | Exemple : équation cartésienne du plan (ABC) | exemple | L2:p10-11 | VI.B | garder L2, Annexe B | |
| R76 | Méthode : intersection de deux plans | méthode | L2:p11 | VI.C | garder L2, Annexe C | |
| R77 | Exemple : intersection des plans Π et 𝒫 | exemple | L2:p11 | VI.C | garder L2, Annexe B | |
| R78 | Méthode : intersection d'une droite et d'un plan | méthode | L2:p11 | VI.C | garder L2, Annexe C | |

# Passages sources

## L2 p. 7
> **Méthode 5.4.— Comment résoudre un système d'équations linéaires.** Des opérations élémentaires *évidentes* sur les lignes permettent-elles de trouver un système équivalent beaucoup plus simple ? Sinon, dans tous les cas, la résolution de $(S)$ s'effectue en deux étapes :
> 1. La **méthode du pivot de Gauss** (**méthode 5.3**) permet de se ramener par opérations élémentaires sur les lignes à un système échelonné, $(S)$.
> 2. On résout alors $(S)$ à l'aide de la **méthode 5.2**.

**Exemple :** on considère le système de 4 équations à 3 inconnues $(S)$ :
$$\begin{cases}x+2y-3z=4 & (L_1)\\ x+3y+z=11 & (L_2)\\ 2x+5y-4z=13 & (L_3)\\ 4x+11y=37 & (L_4)\end{cases}.$$
Résolvons $(S)$ à l'aide de la méthode du pivot de Gauss.

1. $$(S)\iff\begin{cases}x+2y-3z=4 & L_1\\ x+3y+z=11 & L_2\\ 2x+5y-4z=13 & L_3\\ 4x+11y=37 & L_4\end{cases}\iff\begin{cases}\mathbf{1}x+2y-3z=4\\ \mathbf{1}y+4z=7 & L_2\leftarrow L_2-L_1\\ y+2z=5 & L_3\leftarrow L_3-2L_1\\ 3y+12z=21 & L_4\leftarrow L_4-4L_1\end{cases}$$
$$\iff\begin{cases}\mathbf{1}x+2y-3z=4\\ \mathbf{1}y+4z=7\\ \mathbf{1}z=1 & L_3\leftarrow(1/2)(L_2-L_3)\\ 0=0 & L_4\leftarrow L_4-3L_2\end{cases}$$
2. Ainsi, $(S)$ est équivalent à un système échelonné compatible de rang 3. Par remontée, il vient :
$$(S)\iff\begin{cases}x+2y-3z=4\\ y+4z=7\\ z=1\end{cases}\iff\begin{cases}x=1\\ y=3\\ z=1\end{cases}$$
Par conséquent, $(S)$ admet pour unique solution le triplet $(1,3,1)$.

**Mise en œuvre : exercice 5.1, exercice 5.3.**

### Résoudre et discuter un système d'équations linéaires à paramètres

#### Lorsque les paramètres apparaissent au second membre

> **Méthode 5.5.— Comment résoudre un système à second membre paramétré.**
> 1. On applique à la lettre la **méthode 5.3** pour se ramener à un système échelonné.
> 2. Ensuite la **méthode 5.2** permet de guider la discussion.
>    - Si $r=n$, alors le système a une solution unique si $n=p$ ou une infinité de solutions si $n<p$. Ces solutions dépendent des valeurs des paramètres.
>    - Si $r<n$, il y a $n-r$ équations de compatibilités $b_{r+1}=0,\dots,b_n=0$. Comme les seconds membres $b_i$ dépendent des paramètres, il convient de discuter sur la valeur des paramètres. $(S)$ n'a de solutions que si les relations de compatibilité sont vérifiées, donc pour certaines valeurs des paramètres.

## L2 p. 8
**Exemple :** soit $(S)$ $\begin{cases}x-3y+7z=a\\ x+2y-3z=b\\ 7x+4y-z=c\end{cases}$, où $a$, $b$ et $c$ sont trois paramètres réels.

1. On commence par échelonner le système $(S)$
$$(S)\iff\begin{cases}\mathbf{1}x-3y+7z=a & L_1\\ x+2y-3z=b & L_2\\ 7x+4y-z=c & L_3\end{cases}$$
$$\iff\begin{cases}\mathbf{1}x-3y+7z=a & L_1\\ 5y-10z=-a+b & L_2\leftarrow L_2-L_1\\ 25y-50z=-7a+c & L_3\leftarrow L_3-7L_1\end{cases}$$
$$\iff\begin{cases}\mathbf{1}x-3y+7z=a & L_1\\ \mathbf{1}y-2z=-a/5+b/5 & L_2\leftarrow\frac15L_2\\ 0z=-2a-5b+c & L_3\leftarrow L_3-5L_2\end{cases}$$
$$\iff\begin{cases}\mathbf{1}x\qquad+z=2a/5+3b/5 & L_1\leftarrow L_1+3L_2\\ \mathbf{1}y-2z=-a/5+b/5 & L_2\\ 0z=-2a-5b+c & L_3\end{cases}$$
2. D'où la discussion suivante :
   - Si $-2a-5b+c\neq0$, le système (de rang $r=2<n=3$) n'a pas de solution.
   - Si $-2a-5b+c=0$, le système (toujours de rang $r=2$) a une infinité de solutions. La variable $z$ devient une inconnue auxiliaire. L'ensemble des solutions est
   $$\mathcal{S}=\left\{\left(-z+\tfrac25a+\tfrac35b,\ 2z-\tfrac15a+\tfrac15b,\ z\right),\ z\in\mathbb{R}\right\}.$$

**Mise en œuvre : exercice 5.4.**

#### Lorsque les paramètres apparaissent au premier membre

Dans ce cas, il y a parfois des situations où l'on ne peut être certain de la non nullité des coefficients. Nous serons donc contraints de discuter plusieurs cas. La bonne méthode c'est de retarder au maximum cette discussion.

> **Méthode 5.6.— Comment résoudre un système à coefficients paramétrés.**
> 1. Par opérations élémentaires sur les lignes du système, on triangularise le système. À la différence du pivot de Gauss, il se peut que les coefficients de la diagonale principale s'annulent pour certaines valeurs du (des) paramètre(s).
> 2. On distingue plusieurs cas pour les valeurs des paramètres suivant qu'elles annulent, ou pas, les coefficients de la diagonale principale.

**Exemple :** résolvons le système homogène $(S_m)$ $\begin{cases}(1-m)x+2y-z=0\\ -2x-(3+m)y+3z=0\\ x+y-(2+m)z=0\end{cases}$.

## L2 p. 9
1. On triangularise le système.
$$(S_m)\iff\begin{cases}(1-m)x+2y-z=0 & L_1\\ -2x-(3+m)y+3z=0 & L_2\\ x+y-(2+m)z=0 & L_3\end{cases}$$
$$\iff\begin{cases}x+y-(2+m)z=0 & L_1\leftrightarrow L_3\\ -2x-(3+m)y+3z=0 & L_2\\ (1-m)x+2y-z=0 & L_1\leftrightarrow L_1\end{cases}$$
(Sic : la dernière ligne est annotée « $L_1\leftrightarrow L_1$ » dans la source, probablement « $L_3\leftrightarrow L_1$ ».)
$$\iff\begin{cases}x+y-(2+m)z=0 & L_1\\ -(1+m)y-(1+2m)z=0 & L_2\leftarrow L_2+2L_1\\ (1+m)y+(1-m-m^2)z=0 & L_3\leftarrow L_3+(m-1)L_1\end{cases}$$
$$(S_m)\iff\begin{cases}x+y-(2+m)z=0 & L_1\\ -(1+m)y-(1+2m)z=0 & L_2\\ -(m^2+3m)z=0 & L_3\leftarrow L_3+L_2\end{cases}$$
2. Ce dernier système est triangulaire, il est temps de rentrer dans la discussion.
   - Si $m+1\neq0$, c'est-à-dire si $m\neq-1$, on fait les opérations : $L_2\leftarrow\dfrac{1}{-1-m}L_2$ et $L_1\leftarrow L_1-L_2$, ce qui donne :
   $$(S_m)\iff\begin{cases}x\qquad-(3+5m+m^2)/(1+m)\,z=0\\ y\quad+(1+2m)/(1+m)\,z=0\\ \qquad-(3m+m^2)z=0\end{cases}$$
   - Si $m\in\{-3,0\}$, la dernière équation disparaît et $(S_m)$ est de rang 2. Notons $\mathcal{S}_m$ l'ensemble des solutions de $(S_m)$. On a alors :
   $$\mathcal{S}_m=\left\{\left(\frac{3+5m+m^2}{1+m}z,\ \frac{-1-2m}{1+m}z,\ z\right),\ z\in\mathbb{R}\right\}.$$
   - Si $m\notin\{-3,-1,0\}$, $(S_m)$ est de rang 3, il n'y a plus d'inconnue auxiliaire et la dernière équation donne $z=0$. Puis, en remontant, on a $y=0$ et $x=0$.
   $$\mathcal{S}_m=\{(0,0,0)\}.$$
   - Finalement, si $m=-1$, on a :
   $$(S_{-1})\iff\begin{cases}x+y-z=0\\ z=0\\ 2z=0\end{cases}\iff\begin{cases}x+y-z=0\\ z=0\\ 0=0\end{cases}$$
   Ce système est échelonné et de rang 2. On a $z=0$ et $x=-y$ ce qui donne :
   $$\mathcal{S}_{-1}=\{(-y,y,0),\ y\in\mathbb{R}\}.$$
   On a encore une infinité de solutions.

**Mise en œuvre : exercice 5.5, exercice 5.6.**

## L2 p. 10
### Intersections en géométrie du plan et de l'espace

Cette partie est essentiellement basée sur des souvenirs de Terminale, mis au service de la résolution de systèmes linéaires.

- Dans le plan, une droite $\mathcal{D}$ passant par $M_0(x_0,y_0)$ et de vecteur directeur (non nul) $\vec u(\alpha,\beta)$ est l'ensemble des points $M(x,y)$ tels que : $\exists t\in\mathbb{R},\ \overrightarrow{M_0M}=t\vec u$, que l'on peut écrire aussi : $M=M_0+t\vec u$.
- Dans l'espace, une droite $\mathcal{D}$ passant par $M_0(x_0,y_0,z_0)$ et de vecteur directeur $\vec u(\alpha,\beta,\gamma)$ est l'ensemble des points $M(x,y,z)$ tels que : $\exists t\in\mathbb{R},\ \overrightarrow{M_0M}=t\vec u$, que l'on peut écrire aussi : $M=M_0+t\vec u$.
- Dans l'espace, un plan $\mathcal{P}$ passant par $M_0(x_0,y_0,z_0)$ et de couple de vecteurs directeurs (non colinéaires) $\vec u_1(\alpha_1,\beta_1,\gamma_1)$, $\vec u_2(\alpha_2,\beta_2,\gamma_2)$ est l'ensemble des points $M(x,y,z)$ tels que $\exists(t_1,t_2)\in\mathbb{R}^2$, $\overrightarrow{M_0M}=t_1\vec u_1+t_2\vec u_2$.

En traduisant ces égalités vectorielles en coordonnées, on obtient les

**Systèmes d'équations paramétriques**

| d'une droite du plan | d'une droite de l'espace | d'un plan de l'espace |
|---|---|---|
| $\begin{cases}x=x_0+\alpha t\\ y=y_0+\beta t\end{cases}$ | $\begin{cases}x=x_0+\alpha t\\ y=y_0+\beta t\\ z=z_0+\gamma t\end{cases}$ | $\begin{cases}x=x_0+t_1\alpha_1+t_2\alpha_2\\ y=y_0+t_1\beta_1+t_2\beta_2\\ z=z_0+t_1\gamma_1+t_2\gamma_2\end{cases}$ |

> **Méthode 5.7.— Comment passer des équations paramétriques aux cartésiennes.** Qu'il s'agisse d'une droite du plan ou de l'espace, ou bien d'un plan de l'espace, la méthode générale est la même :
> 1. On considère le(s) paramètre(s) $t$ (ou $t_1,t_2$) comme inconnue(s) du système d'équations paramétriques.
> 2. On échelonne le système d'inconnue(s) $t$ (ou $t_1,t_2$) à l'aide de la **méthode 5.3**.
> - Pour une droite du plan, comme le vecteur directeur est non nul, le système est de rang 1, il admet donc une équation de compatibilité : c'est l'équation cartésienne de $\mathcal{D}$ !
> - Pour une droite de l'espace, comme le vecteur directeur est non nul, le système est de rang 1, il admet donc deux équations de compatibilité : c'est le système d'équations cartésiennes de $\mathcal{D}$ !
> - Pour un plan de l'espace, comme les vecteurs directeurs sont non colinéaires, le système est de rang 2, il admet donc une équation de compatibilité : c'est l'équation cartésienne de $\mathcal{P}$ !

**Exemple :** on considère dans l'espace les trois points : $A(-1,2,1)$, $B(1,-6,-1)$, $C(2,2,2)$. Vérifions d'abord que les points $A$, $B$ et $C$ définissent un plan $\mathcal{P}$. Les vecteurs $\overrightarrow{AB}(2,-8,-2)$ et $\overrightarrow{AC}(3,0,1)$ ne sont pas colinéaires car leurs coordonnées ne sont pas proportionnelles. Les points $A,B,C$ n'étant pas alignés, définissent bien un plan $\mathcal{P}$. Un repère de $\mathcal{P}$ est $\left(A,\overrightarrow{AB},\overrightarrow{AC}\right)$, et par conséquent un point $M(x,y,z)$ appartient à $\mathcal{P}$ si et seulement s'il existe des réels $t_1$ et $t_2$ tels que $\overrightarrow{AM}=t_1\overrightarrow{AB}+t_2\overrightarrow{AC}$.

## L2 p. 11
1. $\mathcal{P}$ a donc pour système d'équations paramétriques $(S)$ $\begin{cases}x=-1+2t_1+3t_2\\ y=2-8t_1\\ z=1-2t_1+t_2\end{cases}$.
2. On échelonne ce système d'inconnues $t_1$ et $t_2$ par la méthode du **pivot de Gauss**. Il vient
$$\begin{cases}2t_1+3t_2=x+1 & (L_1)\\ 8t_1=2-y & (L_2)\\ 2t_1-t_2=1-z & (L_3)\end{cases}\iff\begin{cases}8t_1=2-y & L_1\leftarrow L_2\\ 12t_2=4x+y+2 & L_2\leftarrow4L_1-L_2\\ 4t_2=-2-y+4z & L_3\leftarrow L_2-4L_3\end{cases}$$
$$\iff\begin{cases}8t_1=2-y\\ \mathbf{12}t_2=4x+y+2\\ 0=4x+4y-12z+8 & L_3\leftarrow L_2-3L_3\end{cases}$$
Ce système n'est compatible que si $x+y-3z+2=0$, c'est une équation du plan $\mathcal{P}$.

> **Méthode 5.8.— Comment déterminer l'intersection de plans dans l'espace.** Supposons connues des équations cartésiennes de deux plans. Un point $M(x,y,z)$ appartient à l'intersection de ces plans si et seulement si ses coordonnées vérifient le système linéaire formé des deux équations cartésiennes. On échelonne ce système.
> - S'il est de rang 2, l'intersection est une droite (on dit que les deux plans sont sécants).
> - Sinon, (les plans sont parallèles) l'intersection est vide ou le plan commun.

**Exemple :** on sait qu'une équation du plan $\mathcal{P}$ de l'exemple précédent est $x+y-3z+2=0$. Soit le plan $\Pi$ d'équation $x-3y+z-4=0$. Les plans $\Pi$ et $\mathcal{P}$ sont-ils sécants ?
On échelonne le système $(S)$ $\begin{cases}x+y-3z+2=0\\ x-3y+z-4=0\end{cases}$. On obtient $(S)\iff\begin{cases}x+y-3z+2=0\\ 4y-4z+6=0\end{cases}$.
Le système est de rang 2. $\Pi\cap\mathcal{P}$ est une droite, notée $\mathcal{D}$. Il y a une variable libre, $z$. On la passe au second membre et on résout par remontée.
$$(S)\iff\begin{cases}x=2z-\frac12\\ y=z-\frac32\end{cases}$$
On remarque que le point $A\left(\frac12,-1,\frac12\right)\in\mathcal{D}$ et que le vecteur $\vec u(2,1,1)$ dirige $\mathcal{D}$.

> **Méthode 5.9.— Comment déterminer l'intersection d'une droite et d'un plan.** Supposons connus un système d'équations cartésiennes d'une droite $\mathcal{D}$ et une équation d'un plan $\mathcal{P}$. $M(x,y,z)$ appartient à $\mathcal{P}\cap\mathcal{D}$ si et seulement si ses coordonnées vérifient le système linéaire formé des trois équations. On échelonne ce système à l'aide de la **méthode 5.3** :
> - S'il est de rang 3, l'intersection est un point.
> - Sinon, l'intersection est l'ensemble vide ou la droite $\mathcal{D}$.

**Mise en œuvre : exercice 5.10.**
