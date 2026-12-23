# Partie X : lignes du tableau

| R417 | Rotation vectorielle du plan | définition | L4:p8 | X.A.1 | garder L4 ; au programme (exemple de matrice, section Matrices) ; compléter : l'image du vecteur nul est le vecteur nul |
| R418 | Figure : rotation vectorielle du plan | figure | L4:p8 | X.A.1 | garder la source unique |
| R419 | Matrice de rotation du plan | proposition | L4:p8 | X.A.1 | garder L4 ; au programme (exemple de matrice, section Matrices) ; compléter : base orthonormée directe |
| R420 | Les rotations du plan conservent orthogonalité et colinéarité ; image d'un cercle, d'une droite | remarque | L4:p9 | X.A.1 | HP PTSI ; garder L4 |
| R421 | Produit et inverse de matrices de rotation du plan | proposition | L4:p9 | X.A.1 | HP PTSI ; garder L4 |
| R422 | Symétrie vectorielle du plan d'axe D | définition | L4:p9 | X.A.2 | HP PTSI ; garder L4 ; compléter : l'image du vecteur nul est le vecteur nul |
| R423 | Figure : symétrie vectorielle d'axe D | figure | L4:p9 | X.A.2 | garder la source unique |
| R424 | Matrice de symétrie du plan | proposition | L4:p9 | X.A.2 | HP PTSI ; garder L4 ; angle (i,k) = θ/2 |
| R425 | Les symétries du plan conservent orthogonalité et colinéarité ; image d'un cercle, d'une droite | remarque | L4:p9 | X.A.2 | HP PTSI ; garder L4 |
| R426 | Produit et inverse de matrices de symétrie du plan | proposition | L4:p10 | X.A.2 | HP PTSI ; garder L4 |
| R427 | Rotation vectorielle de l'espace d'axe orienté | définition | L7:p13 | X.B.1 | HP PTSI ; garder L7 |
| R428 | Figure : rotation d'axe D de l'espace | figure | L7:p13 | X.B.1 | garder la source unique |
| R429 | Matrice de rotation de l'espace dans une base orthonormée directe adaptée | proposition | L7:p13 | X.B.1 | HP PTSI ; garder L7 |
| R430 | Propriétés des rotations de l'espace | remarque | L7:p14 | X.B.1 | HP PTSI ; garder L7 |
| R431 | Réflexion vectorielle de l'espace par rapport à un plan | définition | L7:p14 | X.B.2 | HP PTSI ; garder L7 |
| R432 | Figure : réflexion par rapport à un plan | figure | L7:p14 | X.B.2 | garder la source unique |
| R433 | Matrice d'une réflexion de l'espace | proposition | L7:p14 | X.B.2 | HP PTSI ; garder L7 ; compléter : K unitaire (la base (I,J,K) est orthonormée) |
| R434 | Propriétés des réflexions de l'espace | remarque | L7:p14 | X.B.2 | HP PTSI ; garder L7 |
| R435 | Symétrie par rapport à une droite vectorielle : rotation d'angle π | remarque | L7:p14 | X.B.2 | HP PTSI ; garder L7 ; la source dit « réflexion par rapport à la droite » |

# Passages sources

## L4 p. 8
## 5 Cercles

**Définition 15.9** (Cercle). Soient $\Omega$ un point du plan et $R$ un réel strictement positif. On appelle **cercle** de centre $\Omega$ et de rayon $R$, l'ensemble des points $M$ du plan tels que $\Omega M=R$.

**Proposition 15.17** (Équation cartésienne d'un cercle). Le cercle de centre $\Omega(x_\Omega,y_\Omega)$ et de rayon $R>0$ admet pour équation :
$$(x-x_\Omega)^2+(y-y_\Omega)^2=R^2.$$

**Proposition 15.18** (Représentation paramétrique d'un cercle). Le cercle de centre $\Omega(x_\Omega,y_\Omega)$ et de rayon $R>0$ admet pour représentation paramétrique :
$$\begin{cases}x=x_\Omega+R\cos(t)\\y=y_\Omega+R\sin(t)\end{cases},\ t\in\mathbf R.$$

**Proposition 15.19** (Caractérisation d'un cercle avec son diamètre). Soit $\mathcal C$ le cercle de diamètre $[AB]$.
$$M\in\mathcal C\iff\overrightarrow{MA}\cdot\overrightarrow{MB}=0.$$

## 6 Transformations vectorielles du plan

**Définition 15.10** (Rotation). Soit $\theta\in\mathbf R$. On appelle **rotation vectorielle** d'angle $\theta$, l'application $r$ du plan qui à un vecteur $\vec u$ associe le vecteur $\vec v=r(\vec u)$ qui vérifie :
$$\|\vec u\|=\|\vec v\|\ \text{ et }\ (\vec u,\vec v)=\theta\,(2\pi).$$

[FIGURE p.8 : vecteur u et son image v = r(u), angle θ]

**Proposition 15.20** (Matrice de rotation). Soit $r$ la rotation vectorielle d'angle $\theta\in\mathbf R$. Si un vecteur $\vec u$ est de coordonnées $\binom{x}{y}$, l'image de $\vec u$ par $r$ est le vecteur $\vec v$ de coordonnées $\binom{x'}{y'}$ vérifiant :
$$\binom{x'}{y'}=R_\theta\times\binom{x}{y}\quad\text{avec }R_\theta=\begin{pmatrix}\cos(\theta)&-\sin(\theta)\\\sin(\theta)&\cos(\theta)\end{pmatrix}.$$
$R_\theta$ s'appelle **matrice de la rotation** $r$.

## L4 p. 9
*Remarques.*
- Les rotations conservent l'orthogonalité, c'est-à-dire si $\vec u\perp\vec v$, alors $r(\vec u)\perp r(\vec v)$.
- Les rotations conservent aussi la colinéarité, c'est-à-dire si $\vec u/\!/\vec v$, alors $r(\vec u)/\!/r(\vec v)$.
- En particulier, l'image par une rotation vectorielle d'un cercle est un cercle de même rayon et l'image d'une droite est une droite.

**Proposition 15.21** (Opérations sur les rotations). Pour tous $(\theta,\theta')\in\mathbf R^2$, on a :
$$R_\theta\times R_{\theta'}=R_{\theta+\theta'},\ R_\theta\text{ est inversible et }R_\theta^{-1}=R_{-\theta}.$$

**Définition 15.11** (Symétrie). Soit $\mathcal D$ une droite de vecteur directeur $\vec k$. On appelle **symétrie vectorielle** d'axe $\mathcal D$, l'application $s$ du plan qui à un vecteur $\vec u$ associe le vecteur $\vec v=s(\vec u)$ qui vérifie :
$$\|\vec u\|=\|\vec v\|\ \text{ et }\ (\vec u,\vec k)=(\vec k,\vec v)\,(2\pi).$$

[FIGURE p.9 : symétrie d'axe D dirigé par k, vecteurs u et v = s(u), angles α égaux]

**Proposition 15.22** (Matrice de symétrie). Soit $s$ la symétrie vectorielle d'axe $\mathcal D$ de vecteur directeur $\vec k$ tel que $(\vec i,\vec k)=\theta/2$. Si un vecteur $\vec u$ est de coordonnées $\binom{x}{y}$, l'image de $\vec u$ par $s$ est le vecteur $\vec v$ de coordonnées $\binom{x'}{y'}$ vérifiant :
$$\binom{x'}{y'}=S_\theta\times\binom{x}{y}\quad\text{avec }S_\theta=\begin{pmatrix}\cos(\theta)&\sin(\theta)\\\sin(\theta)&-\cos(\theta)\end{pmatrix}.$$
$S_\theta$ s'appelle **matrice de la symétrie** $s$.

*Remarque.* Les symétries vectorielles conservent l'orthogonalité, cela signifie que si $\vec u\perp\vec v$ alors $s(\vec u)\perp s(\vec v)$. Les symétries vectorielles conservent aussi la colinéarité, c'est-à-dire si $\vec u/\!/\vec v$ alors $s(\vec u)/\!/s(\vec v)$. En particulier, l'image par une symétrie vectorielle d'un cercle est un cercle de même rayon et l'image d'une droite est une droite.

## L4 p. 10
**Proposition 15.23** (Opérations sur les symétries). Pour tous $(\theta,\theta')\in\mathbf R^2$, on a :
$$S_\theta\times S_{\theta'}=R_{\theta-\theta'},\ S_\theta\text{ est inversible et }S_\theta^{-1}=S_\theta.$$

## Méthodes

**Méthode 1 : Relations entre coordonnnées cartésiennes et coordonnées polaires**
Soit un point $M$ de coordonnées cartésiennes $(x,y)$ et de coordonnées polaires $[r,\theta]$. Le passage des coordonnées cartésiennes aux coordonnées polaires d'un vecteur et inversement se fait d'après les relations suivantes :
$$x=r\cos(\theta),\ y=r\sin(\theta)\text{ et }r^2=x^2+y^2.$$
On choisit souvent $r=\sqrt{x^2+y^2}$ plutôt que $r=-\sqrt{x^2+y^2}$ mais dans tous les cas on adapte notre choix pour déterminer un angle $\theta$ qui convient.

**Exemple 15.1** Déterminer des coordonnées polaires d'un point $M$ de coordonnées cartésiennes $(\sqrt3,-2)$.

**Solution :**
On calcule $r=\sqrt{(\sqrt3)^2+(-2)^2}=\sqrt7$ et on en déduit que l'on a $\cos(\theta)=\dfrac{\sqrt3}{\sqrt7}$ d'où $\theta=\pm\arccos\left(\dfrac{\sqrt3}{\sqrt7}\right)$. Or, puisque l'on a $\sin(\theta)=\dfrac{-2}{\sqrt7}<0$, alors on en déduit finalement que $\theta=-\arccos\left(\dfrac{\sqrt3}{\sqrt7}\right)$. On pourrait bien évidement pu choisir $\theta=-\arccos\left(\dfrac{\sqrt3}{\sqrt7}\right)+2k\pi$ pour n'importe quel entier $k$.
On aurait également pu prendre $[r,\theta]$ avec $r=-\sqrt7$ et $\theta=-\arccos\left(\dfrac{\sqrt3}{\sqrt7}\right)+(2k+1)\pi$, pour $k\in\mathbf Z$.

✓ Comme la fonction arccos est à valeurs dans $[0,\pi]$, si le sinus (donc $y$) était positif, alors on aurait obtenu $\theta=+\arccos\left(\dfrac xr\right)$.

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

## L7 p. 14
*Remarque.* Les rotations vectorielles de l'espace possèdent les mêmes propriétés que les rotations vectorielles du plan : conservation des longueurs, des mesures d'angles. De même, $R_\theta\times R_{\theta'}=R_{\theta+\theta'}$, $R_\theta$ est inversible et $R_\theta^{-1}=R_{-\theta}$.

**Définition 16.14** (Réflexion). Soit $\mathcal P$ un plan vectoriel de l'espace. On appelle **réflexion vectorielle** ou **symétrie vectorielle** par rapport au plan $\mathcal P$, l'application $s$ de l'espace qui à un vecteur $\vec u$ associe le vecteur $\vec v=s(\vec u)$ qui vérifie :
$$\vec v=2p(\vec u)-\vec u,$$
où $p$ est la projection orthogonale sur le plan $\mathcal P$.

[FIGURE p.14 : réflexion par rapport au plan P de normale K : u, p(u), s(u)]

**Proposition 16.27** (Matrice de réflexion). Soit $s$ la symétrie vectorielle par rapport au plan $\mathcal P$ de vecteur normal $\vec K$. Si $\vec u$ est de coordonnées $(x,y,z)$ dans une base orthonormée directe $\mathcal B=(\vec I,\vec J,\vec K)$, l'image de $\vec u$ par $s$ est le vecteur $\vec v=s(\vec u)$ de coordonnées $(x',y',z')$ vérifiant :
$$\begin{pmatrix}x'\\y'\\z'\end{pmatrix}=S\times\begin{pmatrix}x\\y\\z\end{pmatrix}\quad\text{avec }S=\begin{pmatrix}1&0&0\\0&1&0\\0&0&-1\end{pmatrix}.$$
$S$ s'appelle **matrice de la réflexion** $s$ dans la base $\mathcal B$.

*Remarques.*
- Les réflexions vectorielles de l'espace possèdent les mêmes propriétés que les symétries vectorielles du plan : conservation des longueurs, des mesures d'angles géométriques. De même, $S$ est inversible et $S^{-1}=S$.
- La réflexion par rapport à la droite vectorielle $\mathcal D=(O,\vec K)$ correspond à la rotation d'axe $\mathcal D$ et d'angle $\pi$.
