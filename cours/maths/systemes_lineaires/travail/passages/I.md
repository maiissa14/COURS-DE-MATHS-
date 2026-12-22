# Partie I : lignes du tableau

| R1 | Rôle des systèmes linéaires et but du chapitre | remarque (introduction) | L3:p1 | I.A.1 | garder L3 (sans les liens vidéo ni le renvoi au chapitre « Matrices ») |  |
| R2 | Équation linéaire dans les variables x_1, …, x_p | définition | L3:p1,L3:p4 | I.A.1 | garder L3:p4 (cas général) ; le cas ax+by=e de L3:p1 en est un cas particulier ; énoncé à compléter : coefficients dans K (L3 dit « réels », sa remarque p. 5 et L1, L2 autorisent K) |  |
| R3 | Équations linéaires à coefficients rationnels ou complexes | remarque | L3:p5 | I.A.1 | garder L3 |  |
| R4 | Équations implicites ; résoudre = rendre explicite | remarque | L3:p4 | I.A.1 | garder L3 |  |
| R5 | Équation linéaire 2x+3y=6 et contre-exemples (y^2, sin x, racine de y) | exemple | L3:p1 | I.A.1 | garder L3 |  |
| R6 | Système linéaire de n équations à p inconnues ; coefficients, inconnues, second membre | définition | L1:p11,L2:p1,L3:p5 | I.A.2 | mixte (liste d'équations de L3, forme générale et ensembles d'indices de L1 et L2, « inconnues » de L2 et L3) ; énoncé à compléter : n ≥ 1 (L3), coefficients dans K (L1, L2) |  |
| R7 | Rôle des indices i (ligne, équation) et j (colonne, inconnue) ; rangement en lignes et colonnes | remarque | L2:p1,L3:p5 | I.A.2 | mixte |  |
| R8 | Système de 2 équations à 3 inconnues : lecture de n, p et des coefficients (exemple 4 de L3) | exemple | L3:p5 | I.A.2 | garder L3 |  |
| R9 | Écriture du système avec le symbole somme | remarque | L1:p11 | I.A.2 | garder L1 |  |
| R10 | Système homogène (ou sans second membre) | définition | L1:p11,L2:p1,L3:p6 | I.A.3 | mixte (même propriété : tous les b_i nuls ; vocabulaire « sans second membre » de L1) |  |
| R11 | Système homogène associé | définition | L1:p11,L2:p1 | I.A.3 | mixte ; notation (S_0) |  |
| R12 | Solution d'un système linéaire | définition | L1:p11,L2:p1,L3:p5 | I.B.1 | mixte (p-uplet, p-liste ; L3 dit « réels » : forme générale K^p de L1 et L2) |  |
| R13 | Ensemble des solutions ; résoudre un système | définition | L2:p1,L3:p5 | I.B.1 | mixte |  |
| R14 | Vérifier qu'un triplet est ou n'est pas solution (exemple 5 de L3) | exemple | L3:p5 | I.B.1 | garder L3 |  |
| R15 | Système compatible | définition | L1:p11,L2:p1 | I.B.2 | mixte |  |
| R16 | Système incompatible | définition | L2:p1,L3:p6 | I.B.2 | mixte |  |
| R17 | Tout système homogène est compatible : solution nulle (dite triviale) | propriété | L1:p11,L2:p1,L3:p6 | I.B.2 | mixte ; justification en une phrase dans les trois sources |  |
| R18 | Systèmes équivalents (même ensemble de solutions) et notation ⟺ | définition | L2:p1,L3:p5 | I.B.3 | mixte (notation de L2) ; énoncé à compléter : même nombre d'inconnues (implicite) |  |
| R19 | Principe de résolution : se ramener à un système équivalent plus simple | remarque | L1:p12,L3:p5 | I.B.3 | mixte |  |
| R20 | Écriture matricielle AX = B : équivalence avec le système | propriété | L1:p11,L3:p3-4 | I.C.1 | garder L1 (cas général) ; L3 en est le cas 2×2, second membre Y renommé B ; énoncé à compléter : tailles de A, X et B |  |
| R21 | Écriture matricielle et matrice du système (vocabulaire) | définition | L1:p11 | I.C.1 | garder L1 |  |
| R22 | Écriture matricielle AX = 0 du système homogène associé | propriété | L1:p11 | I.C.1 | garder L1 |  |
| R23 | AX combinaison linéaire des colonnes de A ; caractérisation des solutions | propriété | L1:p12 | I.C.2 | garder L1 |  |
| R24 | Compatible si et seulement si B est combinaison linéaire des colonnes de A | propriété | L1:p12 | I.C.2 | garder L1 ; conforme au programme PTSI |  |
| R25 | Structure de l'ensemble des solutions du système homogène : solution nulle, somme, multiple (prop. 5.6 de L2) | proposition | L2:p3 | I.D.1 | garder L2 ; aucune preuve dans les sources |  |
| R26 | Un système homogène ayant une solution non nulle en a une infinité (mini-exercice 4) | exercice sans correction | L3:p6 | I.D.1 | garder L3 en Annexe B ; sans correction : à signaler ; ne pas rédiger de preuve |  |
| R27 | Structure de l'ensemble des solutions d'un système compatible : solution particulière + solutions du système homogène associé | proposition + preuve | L1:p12,L2:p3 | I.D.2 | mixte (même propriété) ; preuve de L1 en Annexe A ; énoncé à compléter : système supposé compatible (L2) ; ERREUR de taille dans la preuve de L1 |  |

# Passages sources

## L1 p. 11
## II Systèmes linéaires

### 1 Définitions

On appelle **système linéaire** de $n$ équations à $p$ inconnues $x_1,\dots,x_p$ tout système du type :
$$(\mathcal{S}) : \left\{\begin{array}{l}a_{1,1}x_1+a_{1,2}x_2+\cdots+a_{1,j}x_j+\cdots+a_{1,p}x_p=b_1\\ \quad\vdots\\ a_{i,1}x_1+a_{i,2}x_2+\cdots+a_{i,j}x_j+\cdots+a_{i,p}x_p=b_i\\ \quad\vdots\\ a_{n,1}x_1+a_{n,2}x_2+\cdots+a_{n,j}x_j+\cdots+a_{n,p}x_p=b_n\end{array}\right.$$
avec $(a_{i,j})_{1\leqslant i\leqslant n,\,1\leqslant j\leqslant p}$ une famille d'éléments de $\mathbb{K}$ et $(b_1,\dots,b_n)\in\mathbb{K}^n$.

- Les $a_{i,j}$ sont appelés **coefficients** du système.
- La $n$–liste $(b_1,\dots,b_n)$ est appelée **second membre** du système.
- On appelle **solution du système** toute $p$–liste $(x_1,\dots,x_p)\in\mathbb{K}^p$ vérifiant les $n$ équations de $(\mathcal{S})$.
- Le système $(\mathcal{S})$ est dit **compatible** s'il admet au moins une solution.
- Lorsque $b_1=\cdots=b_n=0$ on dit que le système est **homogène**, ou que le système est **sans second membre**. Tout système homogène est compatible puisqu'il admet au moins la solution nulle, *i.e.* la $p$–liste $(0,0,\dots,0)$.
- Le système $(\mathcal{S}_0)$ obtenu en remplaçant tous les $b_i$ par $0$ est appelé **système homogène associé** à $(\mathcal{S})$.

Le système $(\mathcal{S})$ s'écrit aussi :
$$\forall i\in[\![1,n]\!]\quad\sum_{j=1}^{p}a_{i,j}x_j=b_i.$$

### 2 Écriture matricielle d'un système linéaire

- Reprenons le système $(\mathcal{S})$ précédemment introduit. Alors, en notant :
$$A=(a_{i,j})_{1\leqslant i\leqslant n,\,1\leqslant j\leqslant p},\quad X=\begin{pmatrix}x_1\\ \vdots\\ x_p\end{pmatrix}\quad\text{et}\quad B=\begin{pmatrix}b_1\\ \vdots\\ b_n\end{pmatrix},$$
la $p$–liste $(x_1,\dots,x_p)$ est solution de $(\mathcal{S})$ si, et seulement si, $AX=B$.
- L'équation matricielle $AX=B$ s'appelle **écriture matricielle** du système $(\mathcal{S})$.
- La matrice $A$ s'appelle la **matrice du système**.
- Avec ces notations, le système homogène associé a pour écriture matricielle $AX=0$.

## L1 p. 12
- En notant $C_1,\dots,C_p$ les colonnes de $A$, on a $AX=\sum_{j=1}^{p}x_jC_j$. Ainsi :
  - la $p$–liste $(x_1,\dots,x_p)$ est solution de $(\mathcal{S})$ si, et seulement si, $\sum_{j=1}^{p}x_jC_j=B$ ;
  - le système $(\mathcal{S})$ est compatible si, et seulement si, $B$ s'écrit comme combinaison linéaire des colonnes de $A$.

### 3 Structure de l'ensemble des solutions

**Proposition 11**
Considérons un système linéaire :
$$(\mathcal{S}) : AX=B.$$
En notant $S$ et $S_0$ les ensembles des solutions des systèmes $(\mathcal{S})$ et $(\mathcal{S}_0)$ respectivement, alors, si $X_1$ est une solution de $(\mathcal{S})$, on a :
$$S=\{X_1+H\mid H\in S_0\}\quad\text{que l'on note aussi}\quad S=X_1+S_0.$$

**Démonstration.** Il s'agit de prouver que si $X_1\in\mathcal{M}_{n,1}(\mathbb{K})$ est une solution *particulière* de $(\mathcal{S})$, alors, pour tout $X\in\mathcal{M}_{n,1}(\mathbb{K})$, $X$ est solution de $(\mathcal{S})$ si, et seulement si, $X-X_1$ est solution du système homogène $(\mathcal{S}_0)$ associé à $(\mathcal{S})$. Pour $X\in\mathcal{M}_{n,1}(\mathbb{K})$, on a :
$$\begin{aligned}X\text{ solution de }(\mathcal{S})&\iff AX=B\\ &\iff AX=AX_1\\ &\iff A(X-X_1)=0\iff X-X_1\text{ solution de }(\mathcal{S}_0).\end{aligned}$$

### 4 Algorithme du pivot de Gauss

La méthode du **pivot de Gauss** a déjà été introduite et mise en œuvre sur des exemples de petits systèmes linéaires dans le chapitre 4 (page 113 et suivantes). Sans donner d'exemples concrets supplémentaires, nous présentons ici la méthode en toute généralité, pour des systèmes de taille $(n,p)$. Le principe est, par opérations élémentaires sur les lignes, de transformer le système $(\mathcal{S})$ en un système plus simple à résoudre.
Commençons par énoncer le résultat qui valide la démarche d'effectuer des opérations élémentaires sur les lignes pour résoudre un système linéaire :

**Proposition 12**
Toute opération élémentaire sur les lignes d'un système linéaire le transforme en un système linéaire qui lui est équivalent.
(Démonstration page 690)

## L2 p. 1
# Résumé de cours

Dans tout le chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$.

## Généralités sur les systèmes d'équations linéaires

**Définition :** On appelle **système d'équations linéaires** un système du type :
$$(S)\ \left\{\begin{array}{l} a_{1,1}x_1 + a_{1,2}x_2 + \cdots + a_{1,p}x_p = b_1 \quad (L_1)\\ a_{2,1}x_1 + a_{2,2}x_2 + \cdots + a_{2,p}x_p = b_2 \quad (L_2)\\ \quad\vdots\\ a_{n,1}x_1 + a_{n,2}x_2 + \cdots + a_{n,p}x_p = b_n \quad (L_n)\end{array}\right.$$

- Pour $i \in [\![1,n]\!]$ et $j \in [\![1,p]\!]$, les nombres $a_{i,j} \in \mathbb{K}$ sont appelés les **coefficients** du système.
- Pour $i \in [\![1,n]\!]$ les nombres $b_i \in \mathbb{K}$ forment ce que l'on appelle le **second membre**.
- Pour $j \in [\![1,p]\!]$ les $x_j$ sont les **inconnues** du système.
- On dit que $(S)$ est un **système de $n$ équations linéaires à $p$ inconnues**.

**Remarque :** les coefficients $(a_{i,j})$ sont indexés par les couples $(i,j) \in [\![1,n]\!]\times[\![1,p]\!]$. Le premier indice $i$ est le numéro de la ligne $(L_i)$. Le deuxième indice $j$ repère la colonne, c'est-à-dire l'inconnue devant laquelle le coefficient apparaît.

**Vocabulaire :** lorsque les $b_i$ sont **tous nuls**, on dit que le système $(S)$ est **homogène**. Dans le cas général, on appelle **système homogène associé à** $(S)$, et on note $(S_o)$, le système de mêmes coefficients que $(S)$ et avec second membre nul.

**Définition :** Soit $(S)$ un système de $n$ équations linéaires à $p$ inconnues. On appelle **solution** du système $(S)$ tout $p$-uplet $(x_1,x_2,\dots,x_p) \in \mathbb{K}^p$ tel que les $n$ équations de $(S)$ soient vérifiées. Résoudre le système $(S)$ consiste à déterminer l'ensemble $\mathcal{S}$ des solutions.
- Un système dont l'ensemble des solutions est vide est dit **incompatible**.
- Un système possédant au moins une solution est dit **compatible**.

**Remarque :** un système homogène est toujours compatible car le $p$-uplet $(0,\dots,0)$ est solution évidente.

## Résolution des systèmes d'équations linéaires

### Opérations élémentaires sur les lignes d'un système

**Définition :** Deux systèmes $(S_1)$ et $(S_2)$ sonts dits **équivalents** s'ils ont le même ensemble de solutions. On note cette relation
$$(S_1) \iff (S_2).$$

**Théorème-Définition 5.1 — Opérations élémentaires sur les lignes d'un système.** On obtient un système équivalent à $(S)$ lorsqu'on effectue les **opérations élémentaires** suivantes :
- échanger l'ordre des lignes $L_i$ et $L_j$ $\quad (L_i \leftrightarrow L_j)$ ;
- multiplier la ligne $L_i$ par une constante non nulle $\lambda_i \in \mathbb{K}^\star$ $\quad (L_i \leftarrow \lambda_i L_i)$ ;
- ajouter à la ligne $L_i$ un multiple d'une autre ligne $L_j$ $(i \neq j)$ $\quad (L_i \leftarrow L_i + \lambda_j L_j)$.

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

## L3 p. 5
- On peut aussi considérer des équations linéaires de nombres rationnels ou de nombres complexes.

Soit $n\geqslant1$ un entier.

**Définition 2.**
Un **système de $n$ équations linéaires à $p$ inconnues** est une liste de $n$ équations linéaires.

On écrit usuellement de tels systèmes en $n$ lignes placées les unes sous les autres.

**Exemple 4.**
Le système suivant a 2 équations et 3 inconnues :
$$\left\{\begin{array}{rcl}x_1-3x_2+x_3&=&1\\ -2x_1+4x_2-3x_3&=&9\end{array}\right.$$
La forme générale d'un système linéaire de $n$ équations à $p$ inconnues est la suivante :
$$\left\{\begin{array}{ll}a_{11}x_1+a_{12}x_2+a_{13}x_3+\cdots+a_{1p}x_p=b_1&(\leftarrow\text{équation }1)\\ a_{21}x_1+a_{22}x_2+a_{23}x_3+\cdots+a_{2p}x_p=b_2&(\leftarrow\text{équation }2)\\ \quad\vdots\\ a_{i1}x_1+a_{i2}x_2+a_{i3}x_3+\cdots+a_{ip}x_p=b_i&(\leftarrow\text{équation }i)\\ \quad\vdots\\ a_{n1}x_1+a_{n2}x_2+a_{n3}x_3+\cdots+a_{np}x_p=b_n&(\leftarrow\text{équation }n)\end{array}\right.$$
Les nombres $a_{ij}$, $i=1,\dots,n$, $j=1,\dots,p$, sont les **coefficients** du système. Ce sont des données. Les nombres $b_i$, $i=1,\dots,n$, constituent le **second membre** du système et sont également des données.
Il convient de bien observer comment on a rangé le système en lignes (une ligne par équation) numérotées de 1 à $n$ par l'indice $i$, et en colonnes : les termes correspondant à une même inconnue $x_j$ sont alignés verticalement les uns sous les autres. L'indice $j$ varie de 1 à $p$. Il y a donc $p$ colonnes à gauche des signes d'égalité, plus une colonne supplémentaire à droite pour le second membre. La notation avec double indice $a_{ij}$ correspond à ce rangement : le premier indice (ici $i$) est le numéro de *ligne* et le second indice (ici $j$) est le numéro de *colonne*. Il est extrêmement important de toujours respecter cette convention.
Dans l'exemple 4, on a $n=2$ (nombre d'équations = nombre de lignes), $p=3$ (nombre d'inconnues = nombre de colonnes à gauche du signe =) et $a_{11}=1$, $a_{12}=-3$, $a_{13}=1$, $a_{21}=-2$, $a_{22}=4$, $a_{23}=-3$, $b_1=1$ et $b_2=9$.

**Définition 3.**
Une **solution** du système linéaire est une liste de $p$ nombres réels $(s_1,s_2,\dots,s_p)$ (un $p$-uplet) tels que si l'on substitue $s_1$ pour $x_1$, $s_2$ pour $x_2$, etc., dans le système linéaire, on obtient une égalité. L'**ensemble des solutions du système** est l'ensemble de tous ces $p$-uplets.

**Exemple 5.**
Le système
$$\left\{\begin{array}{rcl}x_1-3x_2+x_3&=&1\\ -2x_1+4x_2-3x_3&=&9\end{array}\right.$$
admet comme solution $(-18,-6,1)$, c'est-à-dire
$$x_1=-18,\qquad x_2=-6,\qquad x_3=1.$$
Par contre, $(7,2,0)$ ne satisfait que la première équation. Ce n'est donc pas une solution du système.
En règle générale, on s'attache à déterminer l'ensemble des solutions d'un système linéaire. C'est ce que l'on appelle **résoudre** le système linéaire. Ceci amène à poser la définition suivante.

**Définition 4.**
On dit que deux systèmes linéaires sont **équivalents** s'ils ont le même ensemble de solutions.

À partir de là, le jeu pour résoudre un système linéaire donné consistera à le transformer en un système équivalent dont la résolution sera plus simple que celle du système de départ. Nous verrons plus loin comment procéder de façon systématique pour arriver à ce but.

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
