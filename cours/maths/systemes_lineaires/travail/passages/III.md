# Partie III : lignes du tableau

| R74 | Système de Cramer | définition | L2:p3 | III.A.1 | garder L2 ; programme PTSI : A carrée et inversible (formulation équivalente, voir decisions.md) |  |
| R75 | De Cramer si et seulement si équivalent à un système triangulaire à diagonale non nulle (prop. 5.8) | proposition | L2:p3 | III.A.2 | garder L2 ; aucune preuve dans les sources |  |
| R76 | De Cramer si et seulement si le système homogène associé a une unique solution (th. 5.9) | théorème | L2:p3 | III.A.3 | garder L2 ; aucune preuve dans les sources |  |
| R77 | Déterminant d'ordre 2 | définition | L3:p3 | III.B.1 | garder L3 |  |
| R78 | Inverse d'une matrice 2×2 de déterminant non nul | propriété | L3:p4 | III.B.2 | garder L3 ; aucune preuve dans les sources |  |
| R79 | Solution unique X = A^{-1}B lorsque A est inversible (cas 2×2) | propriété | L3:p3-4 | III.B.2 | garder L3 (énoncé limité au cas 2×2) ; second membre Y renommé B ; aucune preuve dans les sources |  |
| R80 | Résoudre un système par inversion de matrice | méthode | L3:p3-4 | III.B.2 | garder L3 |  |
| R81 | Système 2×2 à paramètre t résolu par inversion (exemple 3 de L3) | exemple | L3:p4 | III.B.2 | garder L3 |  |
| R82 | Formules de Cramer pour un système 2×2 | propriété | L3:p3 | III.B.3 | HP (PTSI et PT, cité comme tel par les deux programmes) ; garder L3 ; aucune preuve dans les sources |  |
| R83 | Numérateurs des formules de Cramer : colonne remplacée par le second membre | remarque | L3:p3 | III.B.3 | HP (PTSI et PT) ; garder L3 |  |
| R84 | Résoudre un système 2×2 par la méthode de Cramer | méthode | L3:p3 | III.B.3 | HP (PTSI et PT) ; garder L3 |  |
| R85 | Système 2×2 à paramètre t résolu par les formules de Cramer (exemple 2 de L3) | exemple | L3:p3 | III.B.3 | HP (PTSI et PT) ; garder L3 |  |
| R86 | Résoudre deux systèmes de trois façons et tracer les droites (mini-exercice 1) | exercice sans correction | L3:p4 | III.B.3 | garder L3 en Annexe B ; sans correction : à signaler |  |

# Passages sources

## L2 p. 3
### Résolution d'un système linéaire : cas général

Le cas particulier des systèmes échelonnés est le plus important. En effet :

**Théorème 5.4 — Algorithme du pivot de Gauss.** Tout système de $n$ équations linéaires à $p$ inconnues est équivalent à un système échelonné.

**Proposition 5.5 —** Tout système de $n$ équations linéaires à $p$ inconnues possède
- **ou bien** une infinité de solutions ;
- **ou bien** aucune solution ;
- **ou bien** une unique solution.

### Structure de l'ensemble des solutions d'un système linéaire

**Proposition 5.6 — Structure de $\mathcal{S}_o$.** Soit $(S)$ un système de $n$ équations linéaires à $p$ inconnues. On note $\mathcal{S}_o$ l'ensemble des solutions du système homogène associé.
- $(0,\dots,0)$ appartient à $\mathcal{S}_o$.
- $\forall x=(x_1,\dots,x_p)\in\mathcal{S}_o$, $\forall y=(y_1,\dots,y_p)\in\mathcal{S}_o$, $x+y=(x_1+y_1,\dots,x_p+y_p)\in\mathcal{S}_o$.
- $\forall x=(x_1,\dots,x_p)\in\mathcal{S}_o$, $\forall\lambda\in\mathbb{K}$, $\lambda\cdot x=(\lambda x_1,\dots,\lambda x_p)\in\mathcal{S}_o$

**Proposition 5.7 — Structure de $\mathcal{S}$.** Soit $(S)$ un système compatible de $n$ équations linéaires à $p$ inconnues. Soit $x^\circ=(x_1^\circ,\dots,x_p^\circ)\in\mathbb{K}^p$ une solution particulière de $(S)$. Notons $\mathcal{S}$ et $\mathcal{S}_o$ les ensembles des solutions de $(S)$ et du système homogène associé $(S_o)$. Alors
$$\forall x\in\mathbb{K}^p,\quad x\in\mathcal{S} \iff x-x^\circ\in\mathcal{S}_o$$
soit en d'autres termes $\mathcal{S}=x^\circ+\mathcal{S}_o$.

## Systèmes de Cramer

**Définition :** Un système de $n$ équations linéaires à $n$ inconnues possédant une unique solution est appelé un **système de Cramer**.

**Proposition 5.8 —** Soit $(S)$ un système de $n$ équations à $n$ inconnues. $(S)$ est de Cramer si et seulement si $(S)$ est équivalent à un système triangulaire à coefficients diagonaux tous non nuls.

**Théorème 5.9 —** Soit $(S)$ un système de $n$ équations linéaires à $n$ inconnues. Les assertions suivantes sont équivalentes (⇕) :
- $(S)$ possède une unique solution, c'est-à-dire $(S)$ est de Cramer.
- $(S_o)$ possède une unique solution.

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
