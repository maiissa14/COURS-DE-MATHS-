# Partie IX : lignes du tableau

| R393 | Sphère de centre Ω et de rayon R strictement positif | définition | L5:p18,L7:p12 | IX.A.1 | contradiction C5 : garder les deux versions ; E51 (L7 p.12) : écrit « Soient Ω un point du plan... l'ensemble des points M du plan », proposé « Soient Ω un point de l'espace... l'ensemble des points M de l'espace » |
| R394 | Sphère de centre Ω et de rayon R positif ou nul | définition | L3:p19 | IX.A.1 | contradiction C5 : garder les deux versions ; L7 p.13 écrit aussi un rayon positif ou nul |
| R395 | Figure : sphère, centre et rayon | figure | L3:p19 | IX.A.1 | garder la source unique |
| R396 | Boule de centre Ω et de rayon R | définition | L3:p19 | IX.A.1 | HP PTSI ; garder L3 |
| R397 | Inéquation cartésienne d'une boule | conséquence | L3:p19 | IX.A.1 | HP PTSI ; garder L3 |
| R398 | Équation cartésienne réduite d'une sphère | proposition | L3:p19,L5:p18,L6:p4,L7:p13 | IX.A.2 | mixte ; repère orthonormé |
| R399 | Forme développée de l'équation d'une sphère | théorème | L3:p19,L5:p18 | IX.A.2 | mixte ; noms de coefficients différents, voir notations.md |
| R400 | Réciproque : nature de l'ensemble x² + y² + z² + ax + by + cz + d = 0 (vide, point ou sphère) | proposition | L3:p19,L5:p18 | IX.A.2 | mixte ; discussion complète de L5 |
| R401 | La sphère unité a pour équation x² + y² + z² = 1 | remarque | L3:p19 | IX.A.2 | garder la source unique |
| R402 | Reconnaître l'équation d'une sphère par la forme canonique | méthode | L3:p19 | IX.A.2 | garder la source unique |
| R403 | Sphère x² + y² + z² + 2x - 4y + 6z = 0 | exemple | L5:p18 | IX.A.2 | garder la source unique |
| R404 | Sphère de diamètre [AB] : MA·MB = 0 | proposition | L3:p19,L6:p4,L7:p13 | IX.A.3 | mixte ; compléter : A et B distincts |
| R405 | Trouver l'équation d'une sphère de diamètre donné | méthode | L3:p19 | IX.A.3 | « Utilisation » de L3 : produit scalaire MA·MB = 0 |
| R406 | Intersection d'une sphère et d'un plan | proposition + preuve | L5:p18-19,L6:p4,L7:p24-25 | IX.B.1 | mixte ; preuve de L5 ; centre et rayon du cercle d'intersection |
| R407 | Figure : coupe d'une sphère par un plan | figure | L5:p18 | IX.B.1 | garder la source unique |
| R408 | Position relative d'un plan ou d'une droite et d'une sphère | méthode | L7:p24-25 | IX.B.1 | garder L7, avec ses deux remarques |
| R409 | Positions de plans et de droites par rapport à une sphère selon un paramètre | exemple | L7:p25 | IX.B.1 | garder la source unique |
| R410 | Plan tangent à une sphère : intersection réduite à un point | définition | L5:p19,L7:p24 | IX.B.2 | mixte ; point de tangence : projeté orthogonal du centre |
| R411 | Plan tangent en A : plan passant par A de vecteur normal AΩ | définition | L3:p24 | IX.B.2 | garder L3 |
| R412 | Plan tangent en A : ensemble des M tels que AM·AΩ = 0 | conséquence | L3:p24 | IX.B.2 | garder la source unique |
| R413 | Figure : plan tangent à une sphère | figure | L3:p24 | IX.B.2 | garder la source unique |
| R414 | Intersection d'une droite et d'une sphère ; droite tangente | proposition | L7:p24 | IX.B.3 | énoncé tiré de la méthode 11 de L7 (cas « resp. ») ; sans preuve dans les sources |
| R415 | Sphère tangente à deux droites non coplanaires en deux points donnés | exemple | L6:p7-8 | IX.B.3 | garder L6 (démarche sans calcul numérique) ; utilise le plan médiateur |
| R416 | Intersection de deux sphères | proposition + preuve | L5:p19,L6:p4 | IX.B.4 | mixte ; preuve de L5 ; sphères concentriques |

# Passages sources

## L3 p. 19
### 1.2. Sphères et boules de l'espace

*Rappel* : Une sphère de l'espace est définie comme l'ensemble des points équidistants à un point, appelé centre de la sphère. Conséquence : Une sphère est donc définie par un point (son centre) et un réel $\geqslant0$ (le rayon de la sphère).

**Définition : sphère de l'espace**
Soit $\Omega$ un point de l'espace et $R\geqslant0$. Le point $M$ est un point de la sphère $\mathcal S$ de centre $\Omega$ et de rayon $R$ si $\Omega M=R$.

[FIGURE p.19 : sphère de centre Ω, rayon R, point M]

**Propriété : Équation cartésienne réduite d'une sphère**
Soit $\Omega(x_\Omega;y_\Omega;z_\Omega)$ un point de l'espace muni d'un repère **orthonormal** $(O;\vec\imath,\vec\jmath,\vec k)$ et $R\geqslant0$. $M(x;y;z)$ appartient à la sphère $\mathcal S$ de centre $\Omega$ et de rayon $R$ **ssi** $(x-x_\Omega)^2+(y-y_\Omega)^2+(z-z_\Omega)^2=R^2$.
L'équation $(x-x_\Omega)^2+(y-y_\Omega)^2+(z-z_\Omega)^2=R^2$ s'appelle **équation** (cartésienne) **réduite** de la sphère $\mathcal S$.

**Théorème : Équation cartésienne d'une sphère**
Dans l'espace muni d'un repère **orthonormal** $(O;\vec\imath,\vec\jmath,\vec k)$, toute sphère admet une équation cartésienne de la forme $x^2+y^2+z^2+ax+by+cz+d=0$.

**Réciproque : Équation cartésienne d'une sphère**
Dans l'espace $\mathcal E$ muni d'un repère **orthonormal** $(O;\vec\imath,\vec\jmath,\vec k)$, L'ensemble des points $M(x;y;z)$ vérifiant $x^2+y^2+z^2+ax+by+cz+d=0$ est soit vide, soit un point, soit une sphère.

*Remarque* : $x^2+y^2+z^2=1$ est l'équation de la sphère de centre l'origine du repère et de rayon 1.

**Méthode**
Pour déterminer l'ensemble des points $M(x;y;z)$ vérifiant $x^2+y^2+z^2+ax+by+cz+d=0$, on réduit l'expression sous forme canonique.

**Propriété : Sphère défini par son diamètre**
Soit $A$ et $B$ deux points de l'espace. La sphère de diamètre $[AB]$ est l'ensemble des points $M$ de l'espace tels que : $\overrightarrow{MA}.\overrightarrow{MB}=0$.

**Utilisation**
L'utilisation du produit scalaire permet de trouver l'équation cartésienne de la sphère dont on connaît le diamètre.

**Définition : Boule**
Soit $\Omega$ un point de l'espace et $R\geqslant0$. On appelle **boule** de centre $\Omega$ et de rayon $R$ l'ensemble des points $M$ de l'espace tels que $\Omega M\leqslant R$.

**Conséquence**
Soit $\Omega(x_\Omega;y_\Omega;z_\Omega)$ un point de l'espace muni d'un repère **orthonormal** $(O;\vec\imath,\vec\jmath,\vec k)$ et $R\geqslant0$. $M(x;y;z)$ appartient à la boule de centre $\Omega$ et de rayon $R$ **ssi** $(x-x_\Omega)^2+(y-y_\Omega)^2+(z-z_\Omega)^2\leqslant R^2$.

## 2. Droites dans le plan

### 2.1. Définition

**Définition : Vecteur normal à une droite**
Soit $\mathcal D$ une droite du plan. Le vecteur non nul $\vec n$ est un **vecteur normal de $\mathcal D$** s'il est orthogonal à un vecteur de $\mathcal D$.

**Conséquence**
Soit $\mathcal D$ une droite du plan, $\vec n$ un vecteur normal à $\mathcal D$ et $A$ un point de $\mathcal D$.
$$M\in\mathcal D\iff\overrightarrow{AM}.\vec n=0.$$

[FIGURE p.19 : droite D passant par A et M, vecteur normal n]

**Définition : Droite vectorielle**
Soit $\vec u$ un vecteur non nul. On appelle **droite vectorielle engendrée par $\vec u$** et on note $\mathrm{Vect}(\vec u)$ l'ensemble des vecteurs colinéaires à $\vec u$.
**Autrement dit**, $\mathrm{Vect}(\vec u)=\{\lambda\vec u\,/\,\lambda\in\mathbb R\}$.

## L3 p. 24
**Rappels**
- Trois vecteurs non nuls $\vec u$, $\vec v$ et $\vec w$ sont coplanaires **ssi** $[\vec u;\vec v;\vec w]=0$.
- Dans un repère **orthonormal direct**, si $\vec u\begin{pmatrix}x\\y\\z\end{pmatrix}$, $\vec v\begin{pmatrix}x'\\y'\\z'\end{pmatrix}$ et $\vec w\begin{pmatrix}x''\\y''\\z''\end{pmatrix}$, alors $[\vec u;\vec v;\vec w]=\begin{vmatrix}x&x'&x''\\y&y'&y''\\z&z'&z''\end{vmatrix}$.

**Théorème : Déterminant de trois vecteurs**
Le déterminant des composantes des trois vecteurs de l'espace $\vec u$, $\vec v$ et $\vec w$ (coordonnées ci-dessus) dans une base **orthonormale directe** NE DÉPEND PAS DE LA base orthonormale directe choisie.
On note : $\mathrm{Det}(\vec u;\vec v;\vec w)=\begin{vmatrix}x&x'&x''\\y&y'&y''\\z&z'&z''\end{vmatrix}$.

### 3.5. Plan médiateur d'un segment

**Définition**
Le plan médiateur d'un segment $[AB]$ est l'ensemble des points équidistants de $A$ et de $B$.

**Conséquence**
$M$ appartient au plan médiateur d'un segment $[AB]$ **ssi** $MA=MB$.

**Théorème**
Le plan médiateur du segment $[AB]$ est le plan passant par le milieu de $[AB]$ et perpendiculaire à $(AB)$.

[FIGURE p.24 : plan médiateur de [AB], milieu I, point M équidistant de A et B]

**Conséquence immédiate**
Le vecteur $\overrightarrow{AB}$ est un vecteur normal au plan médiateur du segment $[AB]$.

**Théorème : Caractérisation du plan médiateur d'un segment**
$M$ appartient au plan médiateur d'un segment $[AB]$ **ssi** $\overrightarrow{IM}.\overrightarrow{AB}=0$ avec $I$ milieu de $[AB]$.

### 3.6. Régionnement de l'espace

**Théorème et méthode**
Soit quatre réels $a$, $b$, $c$ et $d$ tels que $(a;b;c)\neq(0;0;0)$. Dans un repère quelconque, l'ensemble des points $M(x;y;z)$ qui vérifient $ax+by+cz+d\geqslant0$ est un demi-espace de frontière le plan $\mathcal P$ d'équation $ax+by+cz+d=0$.
Pour déterminer celui des deux demi-espaces qui convient, on choisit un point $A$ qui n'appartient pas à la frontière (si possible l'origine du repère), et on vérifie si ses coordonnées vérifient ou non l'inéquation. Si les coordonnées de ce point $A$ vérifient l'inéquation, alors le demi-espace est celui de frontière $\mathcal P$ **contenant** le point $A$. Sinon, il s'agit du demi-espace de frontière $\mathcal P$ **ne contenant pas** le point $A$.

### 3.7. Plan tangent à une sphère

**Définition**
Soit $\mathcal S$ une sphère de centre $\Omega$ et $A$ un point de $\mathcal S$. Le plan tangent en $A$ à $\mathcal S$ est le plan passant par $A$ et de vecteur normal $\overrightarrow{A\Omega}$.

[FIGURE p.24 : sphère de centre Ω et plan tangent en A]

**Conséquence**
Soit $\mathcal S$ une sphère de centre $\Omega$ et $A$ un point de $\mathcal S$. Soit $\mathcal P$ le plan tangent à $\mathcal S$ en $A$.
$M\in\mathcal P\iff\overrightarrow{AM}.\overrightarrow{A\Omega}=0$.

## L5 p. 18
## VI Sphères
### 1 Généralités
**Définition 9.** On appelle **sphère** de centre $A$ et de rayon $R>0$ l'ensemble des points $M$ tels que $AM=R$.

#### Équations cartésiennes dans un repère orthonormé
- La sphère de rayon $R$ dont le centre a pour coordonnées $(a,b,c)$ admet pour équation :
$$(x-a)^2+(y-b)^2+(z-c)^2=R^2$$
ou encore : $x^2+y^2+z^2-2ax-2by-2cz+d=0$ avec $d=a^2+b^2+c^2-R^2$.
- Réciproquement, une équation de la forme : $x^2+y^2+z^2-2ax-2by-2cz+d=0$, qui s'écrit aussi :
$$(x-a)^2+(y-b)^2+(z-c)^2+d-a^2-b^2-c^2=0,$$
admet des solutions si, et seulement si, $a^2+b^2+c^2-d\geqslant0$. L'ensemble des points vérifiant l'équation est alors :
  - réduit au point de coordonnées $(a,b,c)$ si $d=a^2+b^2+c^2$,
  - la sphère de centre $\Omega(a,b,c)$ et de rayon $\sqrt{a^2+b^2+c^2-d}$ si $d<a^2+b^2+c^2$.

**Ex. 16.** L'équation cartésienne $x^2+y^2+z^2+2x-4y+6z=0$ se réécrit :
$$(x+1)^2-1+(y-2)^2-4+(z+3)^2-9=0\quad\text{soit}\quad(x+1)^2+(y-2)^2+(z+3)^2=14.$$
Il s'agit donc d'une équation cartésienne de la sphère de centre $\Omega\,(-1;2;-3)$ et de rayon $\sqrt{14}$.

### 2 Problèmes d'intersection
#### Intersection d'une sphère et d'un plan
Soit $\mathcal P$ un plan et $\mathcal S$ une sphère de centre $\Omega$ et de rayon $R$. Notons $H$ le projeté orthogonal de $\Omega$ sur $\mathcal P$. Si $M$ est un point de $\mathcal P$, le théorème de Pythagore permet d'écrire :
$$\Omega M^2=\Omega H^2+HM^2=d^2(\Omega,\mathcal P)+HM^2.$$
Donc $M$ appartient à la sphère $\mathcal S$ si, et seulement si : $HM^2=R^2-d^2(\Omega,\mathcal P)$.

[FIGURE p.18 : coupe d'une sphère $\mathcal S$ de centre $\Omega$ par un plan $\mathcal P$]

Ainsi,
- si $d(\Omega,\mathcal P)>R$, alors $\mathcal P\cap\mathcal S=\varnothing$,

## L5 p. 19
- si $d(\Omega,\mathcal P)=R$, alors $\mathcal P\cap\mathcal S=\{H\}$,
- si $d(\Omega,\mathcal P)<R$, alors $\mathcal P\cap\mathcal S$ est le cercle inclus dans le plan $\mathcal P$ de centre $H$ et de rayon $\sqrt{R^2-d^2(\Omega,\mathcal P)}$. (Exo 17.10)

**Remarque** Dans le cas où l'intersection du plan $\mathcal P$ et de la sphère est réduite à un point, on dit que le plan $\mathcal P$ est **tangent** à la sphère $\mathcal S$.

#### Intersection de deux sphères
Soit $\mathcal S_1$ et $\mathcal S_2$ deux sphères de centres respectifs $\Omega_1$ et $\Omega_2$ et de rayons respectifs $r_1$ et $r_2$.
- Si les deux sphères sont **concentriques**, c'est-à-dire si $\Omega_1=\Omega_2$, alors :
  - soit $r_1=r_2$, et dans ce cas elles sont confondues,
  - soit elles sont d'intersection vide.
- Supposons désormais $\Omega_1\neq\Omega_2$ et montrons que l'intersection de $\mathcal S_1$ et $\mathcal S_2$ est :
  - un point si $\Omega_1\Omega_2=r_1+r_2$ ou $\Omega_1\Omega_2=|r_1-r_2|$,
  - un cercle si $|r_1-r_2|<\Omega_1\Omega_2<r_1+r_2$,
  - vide sinon.

On se place dans un repère orthonormé adapté centré sur $\Omega_1$ tel que $\Omega_2$ ait pour coordonnées $(d,0,0)$ avec $d=\Omega_1\Omega_2>0$. On est donc ramené à déterminer les solutions du système :
$$\begin{cases}x^2+y^2+z^2=r_1^2\\(x-d)^2+y^2+z^2=r_2^2\end{cases}$$
qui est équivalent à :
$$\begin{cases}x^2+y^2+z^2=r_1^2\\2dx=d^2+r_1^2-r_2^2,\end{cases}$$
ce qui correspond à l'intersection de $\mathcal S_1$ et d'un plan $\mathcal P$. On est alors ramené au problème précédent, ce qui permet d'obtenir que l'intersection de $\mathcal S_1$ et $\mathcal S_2$ est un cercle, un point ou l'ensemble vide.

## L6 p. 4
## Droites de l'espace

### Définition et caractérisations d'une droite

Une droite est l'intersection de deux plans non parallèles, d'où la propriété :

**Proposition 15.12. Équations cartésiennes des droites de l'espace.** Les droites de l'espace $\mathbb R^3$ sont données par des équations de la forme :
$$\begin{cases}ax+by+cz+d=0\\a'x+b'y+c'z+d'=0\end{cases},$$
avec les vecteurs $\vec n=(a,b,c)$ et $\vec n'=(a',b',c')$ non colinéaires.

[FIGURE p.4 : deux plans P et P' de normales n et n', droite D = P ∩ P' dirigée par n ∧ n']

### Équations paramétriques d'une droite

**Proposition 15.13. Équations paramétriques des droites de l'espace.** La droite $\mathcal D$ passant par le point $A(x_A,y_A,z_A)$ et dirigée par le vecteur non nul $\vec u=(\alpha,\beta,\gamma)$ est déterminée par les équations paramétriques :
$$\begin{cases}x=x_A+t\cdot\alpha\\y=y_A+t\cdot\beta\\z=z_A+t\cdot\gamma\end{cases},\ t\in\mathbb R.$$

### Distance d'un point à une droite

**Proposition 15.14. Distance d'un point à une droite de l'espace.** Étant donné un point $M_0$ de l'espace et une droite $\mathcal D$ passant par un point $A$ et dirigée par un vecteur non nul $\vec u$, la distance du point $M_0$ à la droite $\mathcal D$ est obtenue par :
$$d(M_0,\mathcal D)=\frac{\|\overrightarrow{M_0A}\wedge\vec u\|}{\|\vec u\|}$$

[FIGURE p.4 : droite D dirigée par u passant par A, point M0 et sa distance à D (angle droit)]

## Sphères

On se place de nouveau dans l'espace rapporté à un repère orthonormé $\mathcal R=(O,\vec\imath,\vec\jmath,\vec k)$.

**Proposition 15.15. Équations cartésiennes des sphères.**
- La sphère $\mathcal S$ de centre $\Omega(x_\Omega,y_\Omega,z_\Omega)$ et de rayon $R$ a pour équation cartésienne :
$$\forall M(x,y,z)\quad M\in\mathcal S\iff\Omega M^2=R^2\iff(x-x_\Omega)^2+(y-y_\Omega)^2+(z-z_\Omega)^2=R^2.$$
- La sphère $\mathcal S$ de diamètre $[AB]$ est donnée par :
$$\forall M\in\mathbb R^3,\quad M\in\mathcal S\iff(\overrightarrow{AM}\cdot\overrightarrow{BM})=0.$$

### Intersections sphères/plans et sphères/sphères

L'intersection sphère/plan ou sphère/sphère peut donner l'ensemble vide, un singleton (en cas de tangence) ou un cercle, selon les mêmes configurations que pour les intersections cercles/droites et cercles/cercles dans le plan.

## L6 p. 7
**Méthode 15.5. Comment calculer un produit mixte.** Soit $\vec u=(u_1,u_2,u_3)$, $\vec v=(v_1,v_2,v_3)$ et $\vec w=(w_1,w_2,w_3)$ trois vecteurs de l'espace $\mathbb R^3$ rapporté à une base orthonormée. Pour calculer le produit mixte $[\vec u,\vec v,\vec w]$ :
1. Écrire les coordonnées de $\vec u$, $\vec v$ et $\vec w$ en colonnes, pour former un tableau à trois lignes et trois colonnes :
$$\begin{vmatrix}u_1&v_1&w_1\\u_2&v_2&w_2\\u_3&v_3&w_3\end{vmatrix}$$
2. Recopier les deux premières colonnes à droite de la troisième.
3. Considérer les trois diagonales descendantes vers le bas à droite issues des trois premiers coefficients de la première ligne puis effectuer les trois produits des trois coefficients rencontrés par diagonale et en faire la somme : résultat noté $\alpha$.
4. Considérer les trois diagonales descendantes vers le bas à gauche issues des trois derniers coefficients de la première ligne puis effectuer les trois produits des trois coefficients rencontrés par diagonale et en faire la somme : résultat noté $\beta$.
5. Calculer $\alpha-\beta$ : le résultat donne le produit mixte (règle de Sarrus).

**Exemple :** résoudre l'équation $\begin{vmatrix}1&2&\lambda\\0&\lambda&2\\-\lambda&-1&1\end{vmatrix}=0$, d'inconnue $\lambda$ dans $\mathbb R$.

On obtient en fonction de $\lambda$ : $\begin{vmatrix}1&2&\lambda\\0&\lambda&2\\-\lambda&-1&1\end{vmatrix}=\lambda^3-3\lambda+2$. Une solution évidente est $\lambda=1$. On factorise par $(\lambda-1)$ : $\lambda^3-3\lambda+2=(\lambda-1)\cdot(\lambda^2+\lambda-2)=(\lambda-1)^2\cdot(\lambda+2)$. L'équation admet exactement deux solutions réelles (dont une solution double !) :
$$\lambda=1\quad\text{et}\quad\lambda=-2.$$

## Plans de l'espace

**Méthode 15.6. Comment déterminer l'équation cartésienne d'un plan.** Pour obtenir l'équation cartésienne d'un plan, on utilise la **proposition 15.7**. Tout dépend du mode de définition du plan $\mathcal P$.

[FIGURE p.7 : trois définitions d'un plan P (point A et normale n=(a,b,c) ; point A et vecteurs u, v ; trois points A, B, C)]

$$\mathcal P:\overrightarrow{AM}\cdot\vec n=0\qquad\mathcal P:[\overrightarrow{AM},\vec u,\vec v]=0\qquad\mathcal P:[\overrightarrow{AM},\overrightarrow{AB},\overrightarrow{AC}]=0$$

**Mise en œuvre : exercice 15.1, exercice 15.7**

**Exemple :** si $\mathcal D(A,\vec u)$ et $\mathcal D'(A',\vec u')$ sont deux droites non coplanaires dans l'espace, comment trouver

## L6 p. 8
la sphère tangente à $\mathcal D$ en $A$ et tangente à $\mathcal D'$ en $A'$ ?
On trouve d'abord les équations cartésiennes des plans $\mathcal P$ et $\mathcal P'$ orthogonaux à $\mathcal D$ et $\mathcal D'$ en $A$ et $A'$ respectivement, grâce à un produit scalaire. On trouve le plan médiateur de $[AA']$ grâce encore à un produit scalaire (faire intervenir le milieu) et l'intersection de ces trois plans donne le centre $\Omega$ de la sphère en résolvant un système linéaire. Le rayon vaudra $r=\Omega A$.

## Droites de l'espace

**Méthode 15.7. Comment passer d'équations cartésiennes à paramétriques**
- Pour passer d'équations cartésiennes $\mathcal D:\begin{cases}a\cdot x+b\cdot y+c\cdot z+d=0\\a'\cdot x+b'\cdot y+c'\cdot z+d'=0\end{cases}$, à des équations paramétriques :
  1. Calculer $(a,b,c)\wedge(a',b',c')$ : un vecteur directeur de $\mathcal D$.
  2. Trouver une solution particulière au système de deux équations à trois inconnues en prenant par exemple l'une des inconnues égale à 0 : un point de $\mathcal D$.
- Pour passer d'équations paramétriques $\begin{cases}x=\alpha\cdot t+p\\y=\beta\cdot t+q\\z=\gamma\cdot t+r\end{cases}$ à des équations cartésiennes, en notant $A(p,q,r)$ et $\vec u=(\alpha,\beta,\gamma)$ :
  1. Trouver un vecteur $\vec n$ orthogonal à $\vec u$.
  2. Calculer $\vec n'=\vec n\wedge\vec u$.
  3. Déterminer des équations des plans $\mathcal P:\overrightarrow{AM}\cdot\vec n=0$ et $\mathcal P':\overrightarrow{AM}\cdot\vec n'=0$.
  4. Regrouper les deux équations à trois inconnues.

**Mise en œuvre : exercice 15.2, exercice 15.3**

**Méthode 15.8. Comment calculer une perpendiculaire commune à deux droites non parallèles.** Soit $\mathcal D$ et $\mathcal D'$ deux droites non parallèles de l'espace. Voici une démarche infaillible :
1. Trouver deux points $A$ et $A'$ puis deux vecteurs directeurs $\vec u$ et $\vec u'$ respectivement pour les droites $\mathcal D$ et $\mathcal D'$.
2. Déterminer des équations cartésiennes des plans $\mathcal P(A,\vec u,\vec u\wedge\vec u')$ et $\mathcal P'(A',\vec u,\vec u\wedge\vec u')$.
3. Regrouper ces deux équations pour former le système d'équations cartésiennes de la perpendiculaire commune à $\mathcal D$ et $\mathcal D'$.

**Exemple :** déterminer la perpendiculaire commune entre la droite $\mathcal D:\begin{cases}2x+5y+z=9\\x+3y+2z=5\end{cases}$ et la droite $\mathcal D'\begin{cases}2x+3y-3z=7\\x+2y-z=5\end{cases}$. Déterminer ensuite les points $H$ et $H'$ appartenant à chacune de ces droites où la distance est atteinte, puis la distance entre les deux droites $\mathcal D$ et $\mathcal D'$. Comment peut-on vérifier le résultat précédent ?

## L7 p. 12
**Proposition 16.22** (Perpendiculaire commune à deux droites). Soient $\mathcal D_1$ et $\mathcal D_2$ deux droites non parallèles et dirigées respectivement par $\vec u_1$ et $\vec u_2$. Il existe une unique droite $\Delta$ rencontrant orthogonalement $\mathcal D_1$ et $\mathcal D_2$ ; cette droite est appelée la **perpendiculaire commune** à $\mathcal D_1$ et $\mathcal D_2$ et on a :
$$\Delta=\mathcal P_1\cap\mathcal P_2,$$
où $\mathcal P_1=A_1+\mathrm{Vect}(\vec u_1,\vec u_1\wedge\vec u_2)$ et $\mathcal P_2=A_2+\mathrm{Vect}(\vec u_2,\vec u_1\wedge\vec u_2)$.

[FIGURE p.12 : droites D1 (A1, H1) et D2 (A2, H2), plans P1 et P2, perpendiculaire commune Δ dirigée par u1 ∧ u2]

**Proposition 16.23** (Distance entre deux droites). Soient $\mathcal D_1$ et $\mathcal D_2$ passant resp. par $A_1$ et $A_2$, et dirigées respectivement par $\vec u_1$ et $\vec u_2$. La distance entre les deux droites $\mathcal D_1$ et $\mathcal D_2$ est la distance $H_1H_2$ où $H_1$ et $H_2$ sont les intersections de la (ou d'une) perpendiculaire commune à $\mathcal D_1$ et $\mathcal D_2$ avec $\mathcal D_1$ et $\mathcal D_2$.
(i) Si $\mathcal D_1$ et $\mathcal D_2$ sont parallèles alors :
$$d(\mathcal D_1,\mathcal D_2)=\frac{\|\overrightarrow{A_1A_2}\wedge\vec u_1\|}{\|\vec u_1\|}=\frac{\|\overrightarrow{A_1A_2}\wedge\vec u_2\|}{\|\vec u_2\|}.$$
(ii) Si $\mathcal D_1$ et $\mathcal D_2$ ne sont pas parallèles alors :
$$d(\mathcal D_1,\mathcal D_2)=\frac{\left|\det(\vec u_1,\vec u_2,\overrightarrow{A_1A_2})\right|}{\|\vec u_1\wedge\vec u_2\|}.$$
*Remarque.* La deuxième formule découle de la formule du volume du parallélépipède construit à l'aide des vecteurs $\overrightarrow{A_1A_2},\vec u_1$ et $\vec u_2$.

## 6 Sphères

**Définition 16.12** (Sphère). Soient $\Omega$ un point du plan et $R$ un réel strictement positif. On appelle **sphère** de centre $\Omega$ et de rayon $R$, l'ensemble des points $M$ du plan tels que $\Omega M=R$.

## L7 p. 13
**Proposition 16.24** (Équation cartésienne d'une sphère). La sphère de centre $\Omega(x_\Omega,y_\Omega,z_\Omega)$ et de rayon $R\geqslant0$ admet pour équation :
$$(x-x_\Omega)^2+(y-y_\Omega)^2+(z-z_\Omega)^2=R^2.$$

**Proposition 16.25** (Caractérisation d'une sphère avec son diamètre). Soit $\mathcal S$ la sphère de diamètre $[AB]$.
$$M\in\mathcal S\iff\overrightarrow{MA}\cdot\overrightarrow{MB}=0.$$

## 7 Transformations vectorielles de l'espace

**Définition 16.13** (Rotation). Soient $\mathcal D$ une droite vectorielle (c'est-à-dire passant par $O$) dirigée par $\vec K$ et $\theta\in\mathbf R$. On appelle **rotation vectorielle** d'axe $\mathcal D$ orienté par $\vec K$ et d'angle $\theta$, l'application $r$ de l'espace qui à un vecteur $\vec u$ associe le vecteur :
$$\vec v=r(\vec u)=r_\theta\left(p(\vec u)\right)+\vec u-p(\vec u),$$
où $p$ est la projection orthogonale sur le plan vectoriel $\mathcal P$ orthogonal à $\vec K$, et $r_\theta$ est la rotation vectorielle dans ce plan.

[FIGURE p.13 : rotation d'axe D orienté par K, vecteurs u, r(u), p(u), r_θ(p(u)), angle θ]

**Proposition 16.26** (Matrice de rotation). Soient $\mathcal D$ une droite vectorielle dirigée et orientée par un vecteur unitaire $\vec K$ et $\theta\in\mathbf R$. Soit $r$ la rotation vectorielle d'axe $\mathcal D$ et d'angle $\theta$. Si $\vec u$ est de coordonnées $(x,y,z)$ dans une base orthonormée directe $\mathcal B=(\vec I,\vec J,\vec K)$, l'image de $\vec u$ par $r$ est le vecteur $\vec v$ de coordonnées $(x',y',z')$ vérifiant :
$$\begin{pmatrix}x'\\y'\\z'\end{pmatrix}=R_\theta\times\begin{pmatrix}x\\y\\z\end{pmatrix}\quad\text{avec }R_\theta=\begin{pmatrix}\cos(\theta)&-\sin(\theta)&0\\\sin(\theta)&\cos(\theta)&0\\0&0&1\end{pmatrix}.$$
$R_\theta$ s'appelle **matrice de la rotation** $r$ dans la base $\mathcal B$.

## L7 p. 24
**Solution :**
- **Méthode 1 :** À l'aide de notre paramétrisation, on obtient que la droite passe par le point $A(0,0,2)$ et qu'elle est dirigée par le vecteur $\vec u(1,-1,1)$. On obtient alors :
$$d(M_0,\mathcal D)=\frac{\|\overrightarrow{AM_0}(1,-2,0)\wedge\vec u(1,-1,1)\|}{\|\vec u\|})=\frac{\|\vec n(-2,-1,1)\|}{\sqrt3}=\frac{\sqrt6}{\sqrt3}=\sqrt2.$$
- **Méthode 2 :** Si on note $H(x,y,z)$ le projeté orthogonal de $M_0$ sur $\mathcal D$, alors d'une part il existe $t_0\in\mathbf R$ tel que $\begin{cases}x=t\\y=-t_0\\z=2+t_0\end{cases}$ et d'autre part on a $\overrightarrow{M_0H}\cdot\vec u=0$ c'est-à-dire $x-y+z=5$. On obtient ainsi $t_0=1$, ce qui nous donne :
$$x=1,\quad y=-1,\quad z=3.$$
On obtient alors $d(M_0,\mathcal D)=\|\overrightarrow{M_0H}(0,1,1)\|=\sqrt2$.
- **Méthode 3 :** $d(M_0,\mathcal D)$ est le minimum de la distance de $M_0$ à un point $M$ parcourant $\mathcal D$. Cette distance étant positive sera minimum si, et seulement si, $d(M_0,\mathcal D)^2$ l'est. Or :
$$d(M_0,\mathcal D)^2=\|\overrightarrow{M_0M}\|^2=(t-1)^2+(-t+2)^2+t^2=3t^2-6t+5$$
admet son minimum pour $t=t_0=1$. On trouve alors $d(M_0,\mathcal D)=\sqrt2$.

✓ Le paramètre trouvé $t=1$ nous fournit aussi les coordonnées du projeté orthogonal du point $M_0$ sur la droite $\mathcal D$, on obtient ainsi $H(1,-1,3)$.

**Méthode 11 : Déterminer la position relative d'une droite ou d'un plan par rapport à une sphère**
Soient $\mathcal S$ une sphère de centre $\Omega$ et de rayon $R$, $\mathcal D$ une droite et $\mathcal P$ un plan de l'espace.
- Si $d(\Omega,\mathcal P)=R$ (resp. $d(\Omega,\mathcal D)=R$), alors $\mathcal P$ (resp. $\mathcal D$) coupe $\mathcal S$ en un seul point $M$, on dit que $\mathcal P$ (resp. $\mathcal D$) est **tangent(e)** à $\mathcal S$ en $M$ ;
- Si $d(\Omega,\mathcal P)<R$ (resp. $d(\Omega,\mathcal D)<R$), alors $\mathcal P$ (resp. $\mathcal D$) coupe la sphère $\mathcal S$ en en un cercle (resp. deux points distincts) ;
- Si $d(\Omega,\mathcal P)>R$ (resp. $d(\Omega,\mathcal D)>R$), alors $\mathcal P$ (resp. $\mathcal D$) ne coupe pas $\mathcal S$.

*Remarques.*
- Dans le cas où le plan $\mathcal P$ (resp. $\mathcal D$) est tangent à $\mathcal S$, le point de tangence $M$ est le projeté orthogonal de $\Omega$ sur $\mathcal P$ (resp. $\mathcal D$).

## L7 p. 25
- Dans le cas où le plan $\mathcal P$ coupe $\mathcal S$ en un cercle, le centre de ce cercle est le projeté orthogonal de $\Omega$, centre de la sphère, sur $\mathcal P$ et son rayon $r$ vérifie la relation de Pythagore $R^2=r^2+d(\Omega,\mathcal P)^2$.

**Exemple 16.11** On considère la sphère $\mathcal S$ d'équation cartésienne $x^2+y^2+z^2+4x-2y+2z+2=0$, le point $A(0,0,b)$ et le vecteur $\vec u(2,1,1)$.
1/ Déterminer la position relative des plans $\mathcal P_a:x+y+z=a$ par rapport à $\mathcal S$ en fonction du réel $a$.
2/ Déterminer la position relative des droites $\mathcal D_b=A+\mathrm{Vect}(\vec u)$ par rapport à $\mathcal S$ en fonction du réel $b$.

**Solution :** Remarquons tout d'abord que l'on a :
$$x^2+y^2+z^2+4x-2y+2z+2=0\iff(x+2)^2+(y-1)^2+(z+1)^2=2^2,$$
donc que $\mathcal S$ est la sphère de centre $\Omega(-2,1,-1)$ et de rayon $R=2$.
1/ Calculons la distance $d_a$ de $\Omega$ à $\mathcal P_a$ :
$$d_a=\frac{|-2+1-1-a|}{\|\vec n(1,1,1)\|}=\frac{|2+a|}{\sqrt3}.$$
On compare alors $d_a$ et $R$ et on obtient :
$$d_a<R\iff\frac{|2+a|}{\sqrt3}<2\iff|2+a|<2\sqrt3\iff-2-2\sqrt3<a<-2+2\sqrt3.$$
Conclusion, si $a=-2\pm2\sqrt3$, alors $\mathcal P_a$ est tangent à $\mathcal S$, si $a\in\,]-2-2\sqrt3,-2+2\sqrt3[$, alors $\mathcal P_a\cap\mathcal S$ est un cercle et si $a\notin[-2-2\sqrt3,-2+2\sqrt3]$, alors $\mathcal P_a\cap\mathcal S=\varnothing$.
2/ La distance $d_b$ de $\Omega$ à $\mathcal D_b$ vaut :
$$d_b=\frac{\|\overrightarrow{A\Omega}(-2,1,-1-b)\wedge\vec u(2,1,1)\|}{\|\vec u\|})=\frac{\|\vec n(2+b,-2b,-4)\|}{\sqrt6}=\frac{\sqrt{5b^2+4b+20}}{\sqrt6}.$$
On compare alors $d_b$ et $R$ et on obtient :
$$d_b<R\iff\frac{\sqrt{5b^2+4b+20}}{\sqrt6}<2\iff5b^2+4b-4<0\iff\frac{-2-2\sqrt6}{5}<b<\frac{-2+2\sqrt6}{5}.$$
Conclusion, si $b=\dfrac{-2\pm2\sqrt6}{5}$, alors $\mathcal D_b$ est tangente à $\mathcal S$, si $b\in\left]\dfrac{-2-2\sqrt6}{5},\dfrac{-2+2\sqrt6}{5}\right[$, alors $\mathcal D_b\cap\mathcal S$ est réduit à deux points et si $b\notin\left[\dfrac{-2-2\sqrt6}{5},\dfrac{-2+2\sqrt6}{5}\right]$, alors $\mathcal D_b\cap\mathcal S=\varnothing$.
