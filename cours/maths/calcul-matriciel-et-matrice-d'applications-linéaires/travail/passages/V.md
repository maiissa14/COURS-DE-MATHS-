# Partie V : lignes du tableau

| R185 | Rang d'une famille finie de vecteurs | définition | L4:p8,L6:p1 | V.A.1 | garder L6 ; ERREUR dans L4 (a_n au lieu de a_p) |
| R186 | Encadrement du rang d'une famille | proposition | L6:p1 | V.A.1 | garder L6 ; sans preuve dans la source |
| R187 | Rang nul, rang égal au nombre de vecteurs | remarque | L6:p2 | V.A.1 | garder L6 |
| R188 | Exemple 1 : rang d'une famille de trois vecteurs de R^4 | exemple | L6:p2 | V.A.1 | garder L6 |
| R189 | Construction d'une application linéaire par l'image d'une base + preuve | théorème | L6:p6-7 | V.B.1 | garder L6 ; deux ERREUR (f manquant ; « x = » manquant) |
| R190 | Exemple 6 : application linéaire de R^n dans R[X] | exemple | L6:p7 | V.B.1 | garder L6 |
| R191 | Image d'une application linéaire en dimension finie : dimension finie, engendrée par l'image d'une base + preuve | proposition | L6:p7-8 | V.B.2 | garder L6 |
| R192 | Rang d'une application linéaire | définition | L4:p8,L6:p7 | V.B.2 | mixte |
| R193 | Majoration du rang par les dimensions de départ et d'arrivée | proposition | L6:p8 | V.B.2 | garder L6 ; sans preuve dans la source |
| R194 | Exemple 7 : rang d'une application linéaire de R^3 dans R^2 | exemple | L6:p8 | V.B.2 | garder L6 |
| R195 | Noyau et image d'une application linéaire (rappel) | définition | L6:p7-8 | V.B.3 | garder L6 |
| R196 | Théorème du rang + preuve | théorème | L6:p8-10 | V.B.3 | garder L6 |
| R197 | Exemple 8 : rang et noyau d'une application de R^4 dans R^3 (deux méthodes) | exemple | L6:p9 | V.B.3 | garder L6 |
| R198 | Exemple 9 : rang et noyau de la dérivée seconde (deux méthodes) | exemple | L6:p10 | V.B.3 | garder L6 |
| R199 | Isomorphisme ; un isomorphisme conserve la dimension + preuve | proposition | L6:p11 | V.B.4 | garder L6 |
| R200 | Entre espaces de même dimension finie : bijective, injective et surjective sont équivalentes + preuve | théorème | L6:p11 | V.B.4 | garder L6 |
| R201 | Exemple 10 : isomorphisme de R^2 | exemple | L6:p11 | V.B.4 | garder L6 |
| R202 | Mini-exercices : applications linéaires, noyau, image, rang (5 énoncés) | exercice | L6:p12 | V.B.4 | garder L6 ; sans correction : à signaler |

# Passages sources

## L4 p. 8
**Exemple :** soit $f$ l'endomorphisme de $\mathbb{R}^3$ canoniquement associé à la matrice $A=\begin{pmatrix}-1&1&1\\3&-2&-4\\-2&1&3\end{pmatrix}$. Déterminons le rang, l'image et le noyau de $f$.
1. $\mathrm{Ker}\,f$. Soit $(x,y,z)\in\mathbb{R}^3$. On a
$$(x,y,z)\in\mathrm{Ker}\,f\iff\left\{\begin{array}{l}-x+y+z=0\\3x-2y-4z=0\\-2x+y+3z=0\end{array}\right.\iff\left\{\begin{array}{l}\mathbf{-1}x+y+z=0\\+y-z=0\\-y+z=0\end{array}\right.\iff\left\{\begin{array}{l}\mathbf{-1}x+y+z=0\\\mathbf{1}y-z=0\\0=0\end{array}\right.$$
$$\iff\left\{\begin{array}{l}x=2z\\y=z\end{array}\right.$$
Ainsi $\mathrm{Ker}\,f=\{(2z,z,z)\,;\,z\in\mathbb{R}\}=\mathsf{Vect}(2,1,1)$. Comme $u=(2,1,1)$ est non nul, il forme une base de $\mathrm{Ker}\,f$.
2. D'après la formule du rang, il s'ensuit que $\mathrm{Rg}\,f=2$.
3. On sait que $\mathrm{Im}\,f=\mathsf{Vect}\{(-1,3,-2),(1,-2,1),(1,-4,3)\}$. En particulier, $v=(-1,3,-2)$ et $w=(1,-2,1)$ forment une famille libre (car ces deux vecteurs sont visiblement non colinéaires) de $\mathrm{Im}\,f$. Il s'agit donc d'une base de $\mathrm{Im}(f)$.

**Mise en œuvre : exercice 19.15**.

## Rang d'une matrice et applications

**Différentes notions de rang**
Au fil des chapitres d'algèbre linéaire, nous avons vu plusieurs notions de rang. Rappelons-les ici pour la convenance du lecteur :
- Soit $\mathcal{A}=(a_1,\dots,a_p)$ une famille de $p$ vecteurs de $E_n$. On appelle rang de $\mathcal{A}$, le nombre entier, noté $\mathrm{Rg}(\mathcal{A})$, égal à la dimension du sous-espace vectoriel de $E_n$ engendré par $\mathcal{A}$.
$$\mathrm{Rg}(\mathcal{A})=\dim\mathsf{Vect}(a_1,\dots,a_n)$$
- Soit $a\in\mathcal{L}(E_p,F_n)$ une application linéaire $E_p$ vers $F_n$. On appelle rang de $a$, le nombre entier, noté $\mathrm{Rg}(a)$, égal à la dimension de l'image de $a$.
$$\mathrm{Rg}(a)=\dim\mathrm{Im}(a)$$
- Lorsque $A\in\mathcal{M}_{n,p}(\mathbb{K})$ est une matrice, elle est canoniquement associée à une application linéaire $a\in\mathcal{L}(\mathbb{K}^p,\mathbb{K}^n)$ et également à une famille de $p$ vecteurs de $\mathbb{K}^n$, $\mathcal{A}=(a_1,\dots,a_p)$. En ce cas, d'après le **théorème-définition 19.11**, on a
$$\mathrm{Rg}(A)=\mathrm{Rg}(a)=\mathrm{Rg}(\mathcal{A})$$
- Enfin, si $(S)$ est un système de $n$ équations linéaires à $p$ inconnues, $(S)$ $AX=B$, alors le rang du système $(S)$ est celui de la matrice $A$.

**Calcul du rang d'une famille de vecteurs, d'une application linéaire**
Par définition, le rang d'un système d'équations linéaires est celui de la matrice des coefficients. Plus généralement, tout calcul de rang se ramène à celui d'une matrice :

## L6 p. 1
# Chapitre 12 : Matrices et applications linéaires

- Vidéo ■ partie 1. Rang d'une famille de vecteurs
- Vidéo ■ partie 2. Applications linéaires en dimension finie
- Vidéo ■ partie 3. Matrice d'une application linéaire
- Vidéo ■ partie 4. Changement de bases
- Fiche d'exercices ♦ Matrice d'une application linéaire

Ce chapitre est l'aboutissement de toutes les notions d'algèbre linéaire vues jusqu'ici : espaces vectoriels, dimension, applications linéaires, matrices. Nous allons voir que dans le cas des espaces vectoriels de dimension finie, l'étude des applications linéaires se ramène à l'étude des matrices, ce qui facilite les calculs.

## 1. Rang d'une famille de vecteurs

Le rang d'une famille de vecteurs est la dimension du plus petit sous-espace vectoriel contenant tous ces vecteurs.

### 1.1. Définition

Soient $E$ un $\mathbb{K}$-espace vectoriel et $\{v_1,\dots,v_p\}$ une famille finie de vecteurs de $E$. Le sous-espace vectoriel $\mathrm{Vect}(v_1,\dots,v_p)$ engendré par $\{v_1,\dots,v_p\}$ étant de dimension finie, on peut donc donner la définition suivante :

**Définition 1** (Rang d'une famille finie de vecteurs)**.** Soit $E$ un $\mathbb{K}$-espace vectoriel et soit $\{v_1,\dots,v_p\}$ une famille finie de vecteurs de $E$. Le **rang** de la famille $\{v_1,\dots,v_p\}$ est la dimension du sous-espace vectoriel $\mathrm{Vect}(v_1,\dots,v_p)$ engendré par les vecteurs $v_1,\dots,v_p$. Autrement dit :
$$\boxed{\mathrm{rg}(v_1,\dots,v_p)=\dim\mathrm{Vect}(v_1,\dots,v_p)}$$
Calculer le rang d'une famille de vecteurs n'est pas toujours évident, cependant il y a des inégalités qui découlent directement de la définition.

**Proposition 1.** Soient $E$ un $\mathbb{K}$-espace vectoriel et $\{v_1,\dots,v_p\}$ une famille de $p$ vecteurs de $E$. Alors :
1. $0\le\mathrm{rg}(v_1,\dots,v_p)\le p$ : le rang est inférieur ou égal au nombre d'éléments dans la famille.
2. Si $E$ est de dimension finie alors $\mathrm{rg}(v_1,\dots,v_p)\le\dim E$ : le rang est inférieur ou égal à la dimension de l'espace ambiant $E$.

## L6 p. 2
**Remarque.**
- Le rang d'une famille vaut 0 si et seulement si tous les vecteurs sont nuls.
- Le rang d'une famille $\{v_1,\dots,v_p\}$ vaut $p$ si et seulement si la famille $\{v_1,\dots,v_p\}$ est libre.

**Exemple 1.** Quel est le rang de la famille $\{v_1,v_2,v_3\}$ suivante dans l'espace vectoriel $\mathbb{R}^4$ ?
$$v_1=\begin{pmatrix}1\\0\\1\\0\end{pmatrix}\quad v_2=\begin{pmatrix}0\\1\\1\\1\end{pmatrix}\quad v_3=\begin{pmatrix}-1\\1\\0\\1\end{pmatrix}$$
- Ce sont des vecteurs de $\mathbb{R}^4$ donc $\mathrm{rg}(v_1,v_2,v_3)\le4$.
- Mais comme il n'y a que 3 vecteurs alors $\mathrm{rg}(v_1,v_2,v_3)\le3$.
- Le vecteur $v_1$ est non nul donc $\mathrm{rg}(v_1,v_2,v_3)\ge1$.
- Il est clair que $v_1$ et $v_2$ sont linéairement indépendants donc $\mathrm{rg}(v_1,v_2,v_3)\ge\mathrm{rg}(v_1,v_2)=2$.

Il reste donc à déterminer si le rang vaut 2 ou 3. On cherche si la famille $\{v_1,v_2,v_3\}$ est libre ou liée en résolvant le système linéaire $\lambda_1v_1+\lambda_2v_2+\lambda_3v_3=0$. On trouve $v_1-v_2+v_3=0$. La famille est donc liée. Ainsi $\mathrm{Vect}(v_1,v_2,v_3)=\mathrm{Vect}(v_1,v_2)$, donc $\mathrm{rg}(v_1,v_2,v_3)=\dim\mathrm{Vect}(v_1,v_2,v_3)=2$.

### 1.2. Rang d'une matrice

Une matrice peut être vue comme une juxtaposition de vecteurs colonnes.

**Définition 2.** On définit le **rang** d'une matrice comme étant le rang de ses vecteurs colonnes.

**Exemple 2.** Le rang de la matrice
$$A=\begin{pmatrix}1&2&-\frac12&0\\2&4&-1&0\end{pmatrix}\in M_{2,4}(\mathbb{K})$$
est par définition le rang de la famille de vecteurs de $\mathbb{K}^2$ : $\left\{v_1=\begin{pmatrix}1\\2\end{pmatrix},v_2=\begin{pmatrix}2\\4\end{pmatrix},v_3=\begin{pmatrix}-\frac12\\-1\end{pmatrix},v_4=\begin{pmatrix}0\\0\end{pmatrix}\right\}$. Tous ces vecteurs sont colinéaires à $v_1$, donc le rang de la famille $\{v_1,v_2,v_3,v_4\}$ est 1 et ainsi $\mathrm{rg}A=1$.

Réciproquement, on se donne une famille de $p$ vecteurs $\{v_1,\dots,v_p\}$ d'un espace vectoriel $E$ de dimension $n$. Fixons une base $\mathcal{B}=\{e_1,\dots,e_n\}$ de $E$. Chaque vecteur $v_j$ se décompose dans la base $\mathcal{B}$ : $v_j=a_{1j}e_1+\cdots+a_{ij}e_i+\cdots+a_{nj}e_n$, ce que l'on note $v_j=\begin{pmatrix}a_{1j}\\\vdots\\a_{ij}\\\vdots\\a_{nj}\end{pmatrix}_{\mathcal{B}}$. En juxtaposant ces vecteurs colonnes, on obtient une matrice $A\in M_{n,p}(\mathbb{K})$. Le rang de la famille $\{v_1,\dots,v_p\}$ est égal au rang de la matrice $A$.

**Définition 3.** On dit qu'une matrice est **échelonnée** par rapport aux colonnes si le nombre de zéros commençant une colonne croît strictement colonne après colonne, jusqu'à ce qu'il ne reste plus que des zéros. Autrement dit, la matrice transposée est échelonnée par rapport aux lignes.

Voici un exemple d'une matrice échelonnée par colonnes ; les $*$ désignent des coefficients quelconques, les $+$

## L6 p. 6
### 1.6. Rang engendré par les vecteurs lignes

On a considéré jusqu'ici une matrice $A\in M_{n,p}(\mathbb{K})$ comme une juxtaposition de vecteurs colonnes $(v_1,\dots,v_p)$ et défini $\mathrm{rg}A=\dim\mathrm{Vect}(v_1,\dots,v_p)$. Considérons maintenant que $A$ est aussi une superposition de vecteurs lignes $(w_1,\dots,w_n)$.

**Proposition 4.** $\mathrm{rg}A=\dim\mathrm{Vect}(w_1,\dots,w_n)$

Nous admettrons ce résultat. Autrement dit : *l'espace vectoriel engendré par les vecteurs colonnes et l'espace vectoriel engendré par les vecteurs lignes sont de même dimension.* Une formulation plus théorique est que *le rang d'une matrice égale le rang de sa transposée* :
$$\boxed{\mathrm{rg}A=\mathrm{rg}A^T}$$
Attention ! Les dimensions $\dim\mathrm{Vect}(v_1,\dots,v_p)$ et $\dim\mathrm{Vect}(w_1,\dots,w_n)$ sont égales, mais les espaces vectoriels $\mathrm{Vect}(v_1,\dots,v_p)$ et $\mathrm{Vect}(w_1,\dots,w_n)$ ne sont pas les mêmes.

**Mini-exercices.**
1. Quel est le rang de la famille de vecteurs $\left(\begin{pmatrix}1\\2\\1\end{pmatrix},\begin{pmatrix}3\\4\\2\end{pmatrix},\begin{pmatrix}0\\-2\\-1\end{pmatrix},\begin{pmatrix}2\\2\\1\end{pmatrix}\right)$ ? Même question pour $\left(\begin{pmatrix}1\\t\\1\end{pmatrix},\begin{pmatrix}t\\1\\t\end{pmatrix},\begin{pmatrix}1\\1\\t\end{pmatrix}\right)$ en fonction du paramètre $t\in\mathbb{R}$.
2. Mettre sous forme échelonnée par rapport aux colonnes la matrice $\begin{pmatrix}1&2&-4&-2&-1\\0&-2&4&2&0\\1&1&-2&-1&1\end{pmatrix}$. Calculer son rang. Idem avec $\begin{pmatrix}1&7&2&5\\-2&1&1&5\\-1&2&1&4\\1&4&1&2\end{pmatrix}$.
3. Calculer le rang de $\begin{pmatrix}2&4&-5&-7\\-1&3&1&2\\1&a&-2&b\end{pmatrix}$ en fonction de $a$ et $b$.
4. Calculer les rangs précédents en utilisant les vecteurs lignes.
5. Soit $f:E\to F$ une application linéaire. Quelle inégalité relie $\mathrm{rg}(f(v_1),\dots,f(v_p))$ et $\mathrm{rg}(v_1,\dots,v_p)$ ? Que se passe-t-il si $f$ est injective ?

## 2. Applications linéaires en dimension finie

Lorsque $f:E\to F$ est une application linéaire et que $E$ est de dimension finie, la théorie de la dimension fournit de nouvelles propriétés très riches pour l'application linéaire $f$.

### 2.1. Construction et caractérisation

Une application linéaire $f:E\to F$, d'un espace vectoriel de dimension finie dans un espace vectoriel quelconque, est entièrement déterminée par les images des vecteurs d'une base de l'espace vectoriel $E$ de départ. C'est ce qu'affirme le théorème suivant :

**Théorème 2** (Construction d'une application linéaire)**.** Soient $E$ et $F$ deux espaces vectoriels sur un même corps $\mathbb{K}$. On suppose que l'espace vectoriel $E$ est de

## L6 p. 7
dimension finie $n$ et que $(e_1,\dots,e_n)$ est une base de $E$. Alors pour tout choix $(v_1,\dots,v_n)$ de $n$ vecteurs de $F$, il existe une et une seule application linéaire $f:E\to F$ telle que, pour tout $i=1,\dots,n$ :
$$f(e_i)=v_i.$$

Le théorème ne fait aucune hypothèse sur la dimension de l'espace vectoriel d'arrivée $F$.

**Exemple 6.** Il existe une unique application linéaire $f:\mathbb{R}^n\to\mathbb{R}[X]$ telle que $f(e_i)=(X+1)^i$ pour $i=1,\dots,n$ (où $(e_1,\dots,e_n)$ est la base canonique de $\mathbb{R}^n$).
Pour un vecteur $x=(x_1,\dots,x_n)$, on a
$$f(x_1,\dots,x_n)=f(x_1e_1+\cdots+x_ne_n)=x_1f(e_1)+\cdots+x_nf(e_n)=\sum_{i=1}^{n}x_i(X+1)^i.$$

*Démonstration.*
- *Unicité.* Supposons qu'il existe une application linéaire $f:E\to F$ telle que $f(e_i)=v_i$, pour tout $i=1,\dots,n$. Pour $x\in E$, il existe des scalaires $x_1,x_2,\dots,x_n$ uniques tels que $x=\sum_{i=1}^{n}x_ie_i$. Comme $f$ est linéaire, on a
$$f(x)=f\left(\sum_{i=1}^{n}x_ie_i\right)=\sum_{i=1}^{n}x_if(e_i)=\sum_{i=1}^{n}x_iv_i.\qquad(*)$$
Donc, si elle existe, $f$ est unique.
- *Existence.* Nous venons de voir que s'il existe une solution c'est nécessairement l'application définie par l'équation $(*)$. Montrons qu'une application définie par l'équation $(*)$ est linéaire et vérifie $f(e_i)=v_i$. Si $(x_1,\dots,x_n)$ (resp. $y=(y_1,\dots,y_n)$) sont les coordonnées de $x$ (resp. $y$) dans la base $(e_1,\dots,e_n)$, alors
$$(\lambda x+\mu y)=f\left(\sum_{i=1}^{n}(\lambda x_i+\mu y_i)e_i\right)=\sum_{i=1}^{n}(\lambda x_i+\mu y_i)f(e_i)$$
$$=\lambda\sum_{i=1}^{n}x_if(e_i)+\mu\sum_{i=1}^{n}y_if(e_i)=\lambda f(x)+\mu f(y).$$
Enfin les coordonnées de $e_i$ sont $(0,\dots,0,1,0,\dots,0)$ (avec un 1 en $i$-ème position), donc $f(e_i)=1\cdot v_i=v_i$. Ce qui termine la preuve du théorème. $\square$

### 2.2. Rang d'une application linéaire

Soient $E$ et $F$ deux $\mathbb{K}$-espaces vectoriels et soit $f:E\to F$ une application linéaire. On rappelle que l'on note $f(E)$ par $\mathrm{Im}f$, c'est-à-dire $\mathrm{Im}f=\{f(x)\mid x\in E\}$. $\mathrm{Im}f$ est un sous-espace vectoriel de $F$.

**Proposition 5.** Si $E$ est de dimension finie, alors :
- $\mathrm{Im}f=f(E)$ est un espace vectoriel de dimension finie.
- Si $(e_1,\dots,e_n)$ est une base de $E$, alors $\mathrm{Im}f=\mathrm{Vect}(f(e_1),\dots,f(e_n))$.

La dimension de cet espace vectoriel $\mathrm{Im}f$ est appelée **rang de $f$** :
$$\boxed{\mathrm{rg}(f)=\dim\mathrm{Im}f=\dim\mathrm{Vect}(f(e_1),\dots,f(e_n))}$$

*Démonstration.* Il suffit de démontrer que tout élément de $\mathrm{Im}f$ est combinaison linéaire des vecteurs $f(e_1),\dots,f(e_n)$.

## L6 p. 8
Soit $y$ un élément quelconque de $\mathrm{Im}f$. Il existe donc un élément $x$ de $E$ tel que $y=f(x)$. Comme $(e_1,\dots,e_n)$ est une base de $E$, il existe des scalaires $(x_1,\dots,x_n)$ tels que $x=\sum_{i=1}^{n}x_ie_i$. En utilisant la linéarité de $f$, on en déduit que $y=f(x)=\sum_{i=1}^{n}x_if(e_i)$, ce qui achève la démonstration. $\square$

Le rang est plus petit que la dimension de $E$ et aussi plus petit que la dimension de $F$, si $F$ est de dimension finie :

**Proposition 6.** Soient $E$ et $F$ deux $\mathbb{K}$-espaces vectoriels de dimension finie et $f:E\to F$ une application linéaire. On a
$$\mathrm{rg}(f)\le\min(\dim E,\dim F).$$

**Exemple 7.** Soit $f:\mathbb{R}^3\to\mathbb{R}^2$ l'application linéaire définie par $f(x,y,z)=(3x-4y+2z,2x-3y-z)$. Quel est le rang de $f$ ?
Si on note $e_1=\begin{pmatrix}1\\0\\0\end{pmatrix}$, $e_2=\begin{pmatrix}0\\1\\0\end{pmatrix}$ et $e_3=\begin{pmatrix}0\\0\\1\end{pmatrix}$, alors $(e_1,e_2,e_3)$ est la base canonique de $\mathbb{R}^3$.
Il s'agit de trouver le rang de la famille $\{v_1,v_2,v_3\}$ :
$$v_1=f(e_1)=f\begin{pmatrix}1\\0\\0\end{pmatrix}=\begin{pmatrix}3\\2\end{pmatrix},\quad v_2=f(e_2)=f\begin{pmatrix}0\\1\\0\end{pmatrix}=\begin{pmatrix}-4\\-3\end{pmatrix},\quad v_3=f(e_3)=f\begin{pmatrix}0\\0\\1\end{pmatrix}=\begin{pmatrix}2\\-1\end{pmatrix}$$
ou, ce qui revient au même, trouver le rang de la matrice
$$A=\begin{pmatrix}3&-4&2\\2&-3&-1\end{pmatrix}.$$
Commençons par estimer le rang sans faire de calculs.
- Nous avons une famille de 3 vecteurs donc $\mathrm{rg}f\le3$.
- Mais en fait les vecteurs $v_1,v_2,v_3$ vivent dans un espace de dimension 2 donc $\mathrm{rg}f\le2$.
- $f$ n'est pas l'application linéaire nulle (autrement dit $v_1,v_2,v_3$ ne sont pas tous nuls) donc $\mathrm{rg}f\ge1$.

Donc le rang de $f$ vaut 1 ou 2. Il est facile de voir que $v_1$ et $v_2$ sont linéairement indépendants, donc le rang est 2 :
$$\mathrm{rg}f=\mathrm{rg}(f(e_1),f(e_2),f(e_3))=\dim\mathrm{Vect}(v_1,v_2,v_3)=2$$
Remarque : il est encore plus facile de voir que le rang de la matrice $A$ est 2 en remarquant que ses deux seules lignes ne sont pas colinéaires.

### 2.3. Théorème du rang

Le théorème du rang est un résultat fondamental dans la théorie des applications linéaires en dimension finie.
On se place toujours dans la même situation :
- $f:E\to F$ est une application linéaire entre deux $\mathbb{K}$-espaces vectoriels,
- $E$ est un espace vectoriel de dimension finie,
- le **noyau** de $f$ est $\mathrm{Ker}f=\{x\in E\mid f(x)=0_F\}$ ; c'est un sous-espace vectoriel de $E$, donc $\mathrm{Ker}f$ est de dimension finie,
- l'**image** de $f$ est $\mathrm{Im}f=f(E)=\{f(x)\mid x\in E\}$ ; c'est un sous-espace vectoriel de $F$ et est de dimension finie.

Le théorème du rang donne une relation entre la dimension du noyau et la dimension de l'image de $f$.

**Théorème 3** (Théorème du rang)**.** Soit $f:E\to F$ une application linéaire entre deux $\mathbb{K}$-espaces vectoriels, $E$ étant de dimension finie. Alors

## L6 p. 9
$$\boxed{\dim E=\dim\mathrm{Ker}f+\dim\mathrm{Im}f}$$
Autrement dit : $\boxed{\dim E=\dim\mathrm{Ker}f+\mathrm{rg}f}$
Dans la pratique, cette formule sert à déterminer la dimension du noyau connaissant le rang, ou bien le rang connaissant la dimension du noyau.

**Exemple 8.** Soit l'application linéaire
$$\begin{array}{rccc}f:&\mathbb{R}^4&\longrightarrow&\mathbb{R}^3\\&(x_1,x_2,x_3,x_4)&\longmapsto&(x_1-x_2+x_3,2x_1+2x_2+6x_3+4x_4,-x_1-2x_3-x_4)\end{array}$$
Calculons le rang de $f$ et la dimension du noyau de $f$.
- **Première méthode.** On calcule d'abord le noyau :
$$(x_1,x_2,x_3,x_4)\in\mathrm{Ker}f\iff f(x_1,x_2,x_3,x_4)=(0,0,0)\iff\begin{cases}x_1-x_2+x_3=0\\2x_1+2x_2+6x_3+4x_4=0\\-x_1-2x_3-x_4=0\end{cases}$$
On résout ce système et on trouve qu'il est équivalent à
$$\begin{cases}x_1-x_2+x_3=0\\x_2+x_3+x_4=0\end{cases}$$
On choisit $x_3$ et $x_4$ comme paramètres et on trouve :
$$\mathrm{Ker}f=\left\{(-2x_3-x_4,-x_3-x_4,x_3,x_4)\mid x_3,x_4\in\mathbb{R}\right\}=\left\{x_3\begin{pmatrix}-2\\-1\\1\\0\end{pmatrix}+x_4\begin{pmatrix}-1\\-1\\0\\1\end{pmatrix}\mid x_3,x_4\in\mathbb{R}\right\}=\mathrm{Vect}\left(\begin{pmatrix}-2\\-1\\1\\0\end{pmatrix},\begin{pmatrix}-1\\-1\\0\\1\end{pmatrix}\right)$$
Les deux vecteurs définissant le noyau sont linéairement indépendants, donc $\dim\mathrm{Ker}f=2$.
On applique maintenant le théorème du rang pour en déduire sans calculs la dimension de l'image : $\dim\mathrm{Im}f=\dim\mathbb{R}^4-\dim\mathrm{Ker}f=4-2=2$. Donc le rang de $f$ est 2.
- **Deuxième méthode.** On calcule d'abord l'image. On note $(e_1,e_2,e_3,e_4)$ la base canonique de $\mathbb{R}^4$. Calculons $v_i=f(e_i)$ :
$$v_1=f(e_1)=f\begin{pmatrix}1\\0\\0\\0\end{pmatrix}=\begin{pmatrix}1\\2\\-1\end{pmatrix}\quad v_2=f(e_2)=f\begin{pmatrix}0\\1\\0\\0\end{pmatrix}=\begin{pmatrix}-1\\2\\0\end{pmatrix}$$
$$v_3=f(e_3)=f\begin{pmatrix}0\\0\\1\\0\end{pmatrix}=\begin{pmatrix}1\\6\\-2\end{pmatrix}\quad v_4=f(e_4)=f\begin{pmatrix}0\\0\\0\\1\end{pmatrix}=\begin{pmatrix}0\\4\\-1\end{pmatrix}$$
On réduit la matrice $A$, formée des vecteurs colonnes, sous une forme échelonnée :
$$A=\begin{pmatrix}1&-1&1&0\\2&2&6&4\\-1&0&-2&-1\end{pmatrix}\sim\begin{pmatrix}1&0&0&0\\2&4&0&0\\-1&-1&0&0\end{pmatrix}$$
Donc le rang de $A$ est 2, ainsi
$$\mathrm{rg}f=\dim\mathrm{Im}f=\dim\mathrm{Vect}(f(e_1),f(e_2),f(e_3),f(e_4))=2$$
Maintenant, par le théorème du rang, $\dim\mathrm{Ker}f=\dim\mathbb{R}^4-\mathrm{rg}f=4-2=2$.

On trouve bien sûr le même résultat par les deux méthodes.

## L6 p. 10
**Exemple 9.** Soit l'application linéaire
$$f:\mathbb{R}_n[X]\longrightarrow\mathbb{R}_n[X],\quad P(X)\longmapsto P''(X)$$
où $P''(X)$ est la dérivée seconde de $P(X)$. Quel est le rang et la dimension du noyau de $f$ ?
- **Première méthode.** On calcule d'abord le noyau :
$$P(X)\in\mathrm{Ker}f\iff f(P(X))=0\iff P''(X)=0\iff P'(X)=a\iff P(X)=aX+b$$
où $a,b\in\mathbb{R}$ sont des constantes. Cela prouve que $\mathrm{Ker}f$ est engendré par les deux polynômes : 1 (le polynôme constant) et $X$. Ainsi $\mathrm{Ker}f=\mathrm{Vect}(1,X)$. Donc $\dim\mathrm{Ker}f=2$. Par le théorème du rang, $\mathrm{rg}f=\dim\mathrm{Im}f=\dim\mathbb{R}_n[X]-\dim\mathrm{Ker}f=(n+1)-2=n-1$.
- **Deuxième méthode.** On calcule d'abord l'image : $(1,X,X^2,\dots,X^n)$ est une base de l'espace de départ $\mathbb{R}_n[X]$, donc
$$\mathrm{rg}f=\dim\mathrm{Im}f=\dim\mathrm{Vect}(f(1),f(X),\dots,f(X^n)).$$
Tout d'abord, $f(1)=0$ et $f(X)=0$. Pour $k\ge2$, $f(X^k)=k(k-1)X^{k-2}$. Comme les degrés sont échelonnés, il est clair que $\{f(X^2),f(X^3),\dots,f(X^n)\}=\{2,6X,12X^2,\dots,n(n-1)X^{n-2}\}$ engendre un espace de dimension $n-1$, donc $\mathrm{rg}f=n-1$. Par le théorème du rang, $\dim\mathrm{Ker}f=\dim\mathbb{R}_n[X]-\mathrm{rg}f=(n+1)-(n-1)=2$.

*Preuve du théorème du rang.*
- Premier cas : $f$ est injective. En désignant par $(e_1,\dots,e_n)$ une base de $E$, nous avons vu que la famille à $n$ éléments $(f(e_1),\dots,f(e_n))$ est une famille libre de $F$ (car $f$ est injective), donc une famille libre de $\mathrm{Im}f$. De plus, $\{f(e_1),\dots,f(e_n)\}$ est une partie génératrice de $\mathrm{Im}f$. Donc $(f(e_1),\dots,f(e_n))$ est une base de $\mathrm{Im}f$. Ainsi $\dim\mathrm{Im}f=n$, et comme $f$ est injective, $\dim\mathrm{Ker}f=0$, et ainsi le théorème du rang est vrai.
- Deuxième cas : $f$ n'est pas injective. Dans ce cas le noyau de $f$ est un sous-espace de $E$ de dimension $p$ avec $1\le p\le n$. Soit $(\epsilon_1,\dots,\epsilon_p)$ une base de $\mathrm{Ker}f$. D'après le théorème de la base incomplète, il existe $n-p$ vecteurs $\epsilon_{p+1},\dots,\epsilon_n$ de $E$ tels que $(\epsilon_1,\epsilon_2,\dots,\epsilon_n)$ soit une base de $E$.
Alors $\mathrm{Im}f$ est engendrée par les vecteurs $f(\epsilon_1),f(\epsilon_2),\dots,f(\epsilon_n)$. Mais, comme pour tout $i$ vérifiant $1\le i\le p$ on a $f(\epsilon_i)=0$, $\mathrm{Im}f$ est engendrée par les vecteurs $f(\epsilon_{p+1}),\dots,f(\epsilon_n)$.
Montrons que ces vecteurs forment une famille libre. Soient $\alpha_{p+1},\dots,\alpha_n$ des scalaires tels que
$$\alpha_{p+1}f(\epsilon_{p+1})+\cdots+\alpha_nf(\epsilon_n)=0.$$
Puisque $f$ est une application linéaire, cette égalité équivaut à l'égalité $f(\alpha_{p+1}\epsilon_{p+1}+\cdots+\alpha_n\epsilon_n)=0$, qui prouve que le vecteur $\alpha_{p+1}\epsilon_{p+1}+\cdots+\alpha_n\epsilon_n$ appartient au noyau de $f$. Il existe donc des scalaires $\lambda_1,\dots,\lambda_p$ tels que
$$\alpha_{p+1}\epsilon_{p+1}+\cdots+\alpha_n\epsilon_n=\lambda_1\epsilon_1+\cdots+\lambda_p\epsilon_p.$$
Comme $(\epsilon_1,\epsilon_2,\dots,\epsilon_n)$ est une base de $E$, les vecteurs $\epsilon_1,\epsilon_2,\dots,\epsilon_n$ sont linéairement indépendants et par conséquent pour tout $i=1,\dots,p$, $\lambda_i=0$, et pour tout $i=p+1,\dots,n$, $\alpha_i=0$. Les vecteurs $f(\epsilon_{p+1}),\dots,f(\epsilon_n)$ définissent donc bien une base de $\mathrm{Im}f$. Ainsi le sous-espace vectoriel $\mathrm{Im}f$ est de dimension $n-p$, ce qui achève la démonstration.

On remarquera le rôle essentiel joué par le théorème de la base incomplète dans cette démonstration. $\square$

## L6 p. 11
### 2.4. Application linéaire entre deux espaces de même dimension

Rappelons qu'un **isomorphisme** est une application linéaire bijective. Un isomorphisme implique que les espaces vectoriels de départ et d'arrivée ont la même dimension. La bijection réciproque est aussi une application linéaire.

**Proposition 7.** Soit $f:E\to F$ un isomorphisme d'espaces vectoriels. Si $E$ (respectivement $F$) est de dimension finie, alors $F$ (respectivement $E$) est aussi de dimension finie et on a $\dim E=\dim F$.

*Démonstration.* Si $E$ est de dimension finie, alors comme $f$ est surjective, $F=\mathrm{Im}f$, donc $F$ est engendré par l'image d'une base de $E$. On a donc $F$ de dimension finie et $\dim F\le\dim E$. De même $f^{-1}:F\to E$ est un isomorphisme, donc $f^{-1}(F)=E$, ce qui prouve cette fois $\dim E\le\dim F$. Si c'est $F$ qui est de dimension finie, on fait le même raisonnement avec $f^{-1}$. $\square$

Nous allons démontrer une sorte de réciproque, qui est extrêmement utile.

**Théorème 4.** Soit $f:E\to F$ une application linéaire avec $E$ et $F$ de dimension finie. Supposons $\dim E=\dim F$. Alors les assertions suivantes sont équivalentes :
- (i) $f$ est bijective
- (ii) $f$ est injective
- (iii) $f$ est surjective

Autrement dit, dans le cas d'une application linéaire entre deux espaces de **même** dimension, pour démontrer qu'elle est bijective, il suffit de démontrer l'une des deux propriétés : injectivité ou surjectivité.

*Démonstration.* C'est immédiat à partir du théorème du rang. En effet, la propriété $f$ injective équivaut à $\mathrm{Ker}f=\{0\}$, donc d'après le théorème du rang, $f$ est injective si et seulement si $\dim\mathrm{Im}f=\dim E$. D'après l'hypothèse sur l'égalité des dimensions de $E$ et de $F$, ceci équivaut à $\dim\mathrm{Im}f=\dim F$. Cela équivaut donc à $\mathrm{Im}f=F$, c'est-à-dire $f$ est surjective. $\square$

**Exemple 10.** Soit $f:\mathbb{R}^2\to\mathbb{R}^2$ définie par $f(x,y)=(x-y,x+y)$. Une façon simple de montrer que l'application linéaire $f$ est bijective est de remarquer que l'espace de départ et l'espace d'arrivée ont même dimension. Ensuite on calcule le noyau :
$$(x,y)\in\mathrm{Ker}f\iff f(x,y)=0\iff(x-y,x+y)=(0,0)\iff\begin{cases}x+y=0\\x-y=0\end{cases}\iff(x,y)=(0,0)$$
Ainsi $\mathrm{Ker}f=\{(0,0)\}$ est réduit au vecteur nul, ce qui prouve que $f$ est injective et donc, par le théorème 4, que $f$ est un isomorphisme.

**Exemple 11.** On termine par la justification que si une matrice admet un inverse à droite, alors c'est aussi un inverse à gauche. La preuve se fait en deux temps : (1) l'existence d'un inverse à gauche ; (2) l'égalité des inverses. Soit $A\in M_n(\mathbb{K})$ une matrice admettant un inverse à droite, c'est-à-dire il existe $B\in M_n(\mathbb{K})$ tel que $AB=I$.
1. Soit $f:M_n(\mathbb{K})\to M_n(\mathbb{K})$ définie par $f(M)=MA$.
   - (a) $f$ est une application linéaire, car $f(\lambda M+\mu N)=(\lambda M+\mu N)A=\lambda f(M)+\mu f(N)$.
   - (b) $f$ est injective : en effet supposons $f(M)=O$ (où $O$ est la matrice nulle), cela donne $MA=O$. On multiplie cette égalité par $B$ à droite, ainsi $MAB=OB$, donc $MI=O$, donc $M=O$.

## L6 p. 12
- (c) Par le théorème 4, $f$ est donc aussi surjective.
   - (d) Comme $f$ est surjective, alors en particulier l'identité est dans l'image de $f$. C'est-à-dire il existe $C\in M_n(\mathbb{K})$ tel que $f(C)=I$. Ce qui est exactement dire que $C$ est un inverse à gauche de $A$ : $CA=I$.
2. Nous avons $AB=I$ et $CA=I$. Montrons $B=C$. Calculons $CAB$ de deux façons :
$$(CA)B=IB=B\quad\text{et}\quad C(AB)=CI=C$$
donc $B=C$.

**Mini-exercices.**
1. Soit $(e_1,e_2,e_3)$ la base canonique de $\mathbb{R}^3$. Donner l'expression de $f(x,y,z)$ où $f:\mathbb{R}^3\to\mathbb{R}^3$ est l'application linéaire qui envoie $e_1$ sur son opposé, qui envoie $e_2$ sur le vecteur nul et qui envoie $e_3$ sur la somme des trois vecteurs $e_1,e_2,e_3$.
2. Soit $f:\mathbb{R}^3\to\mathbb{R}^2$ définie par $f(x,y,z)=(x-2y-3z,2y+3z)$. Calculer une base du noyau de $f$, une base de l'image de $f$ et vérifier le théorème du rang.
3. Même question avec $f:\mathbb{R}^3\to\mathbb{R}^3$ définie par $f(x,y,z)=(-y+z,x+z,x+y)$.
4. Même question avec l'application linéaire $f:\mathbb{R}_n[X]\to\mathbb{R}_n[X]$ qui à $X^k$ associe $X^{k-1}$ pour $1\le k\le n$ et qui à 1 associe 0.
5. Lorsque c'est possible, calculer la dimension du noyau, le rang et dire si $f$ peut être injective, surjective, bijective :
   - Une application linéaire surjective $f:\mathbb{R}^7\to\mathbb{R}^4$.
   - Une application linéaire injective $f:\mathbb{R}^5\to\mathbb{R}^8$.
   - Une application linéaire surjective $f:\mathbb{R}^4\to\mathbb{R}^4$.
   - Une application linéaire injective $f:\mathbb{R}^6\to\mathbb{R}^6$.

## 3. Matrice d'une application linéaire

Nous allons voir qu'il existe un lien étroit entre les matrices et les applications linéaires. À une matrice on associe naturellement une application linéaire. Et réciproquement, étant donné une application linéaire, et des bases pour les espaces vectoriels de départ et d'arrivée, on associe une matrice.
Dans cette section, tous les espaces vectoriels sont de dimension finie.

### 3.1. Matrice associée à une application linéaire

Soient $E$ et $F$ deux $\mathbb{K}$-espaces vectoriels de dimension finie. Soient $p$ la dimension de $E$ et $\mathscr{B}=(e_1,\dots,e_p)$ une base de $E$. Soient $n$ la dimension de $F$ et $\mathscr{B}'=(f_1,\dots,f_n)$ une base de $F$. Soit enfin $f:E\to F$ une application linéaire.
Les propriétés des applications linéaires entre deux espaces de dimension finie permettent d'affirmer que :
- l'application linéaire $f$ est déterminée de façon unique par l'image d'une base de $E$, donc par les vecteurs $f(e_1),f(e_2),\dots,f(e_p)$.
- Pour $j\in\{1,\dots,p\}$, $f(e_j)$ est un vecteur de $F$ et s'écrit de manière unique comme combinaison linéaire des vecteurs de la base $\mathscr{B}'=(f_1,f_2,\dots,f_n)$ de $F$. Il existe donc $n$ scalaires uniques $a_{1,j},a_{2,j},\dots,a_{n,j}$ (parfois aussi notés $a_{1j},a_{2j},\dots,a_{nj}$) tels que
$$f(e_j)=a_{1,j}f_1+a_{2,j}f_2+\cdots+a_{n,j}f_n=\begin{pmatrix}a_{1,j}\\a_{2,j}\\\vdots\\a_{n,j}\end{pmatrix}_{\mathscr{B}'}.$$
