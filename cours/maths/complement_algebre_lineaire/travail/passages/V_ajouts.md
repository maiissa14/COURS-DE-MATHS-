# Partie V : ajouts de L6 (seules lignes à rédiger, à insérer dans l'existant)

| R386 | {0_E} est stable par tout endomorphisme | remarque | L6:p15 | V.A.1 | AJOUT L6 ; insérer après R262 (E stable, déjà dans le cours) |  |
| R387 | Intersection et somme de sous-espaces stables par f : stables par f | propriété | L6:p15 | V.A.1 | AJOUT L6 ; insérer après la ligne précédente ; sans preuve dans la source |  |
| R388 | Ker(f), Im(f), tout sous-espace inclus dans Ker(f) ou contenant Im(f) : stables par f | propriété | L6:p15 | V.A.1 | AJOUT L6 ; insérer après la ligne précédente ; sans preuve dans la source |  |
| R389 | Les homothéties sont les seuls endomorphismes qui stabilisent tous les sous-espaces vectoriels | exemple | L6:p15 | V.A.1 | AJOUT L6 ; renvoi ; la réciproque est affirmée sans preuve (exercice absent du PDF) : à signaler |  |
| R390 | Rotation d'angle θ ∉ πℤ de ℝ² : seuls {0} et ℝ² sont stables | exemple | L6:p15 | V.A.1 | AJOUT L6 ; renvoi ; corrigé |  |
| R391 | Si f et g commutent, Ker(g) et Im(g) sont stables par f | propriété | L6:p15 | V.A.1 | AJOUT L6 ; insérer après les sous-espaces stables usuels ; énoncé + preuve (Annexe A) |  |
| R392 | Stabilité vérifiée sur une famille génératrice de F | propriété | L6:p16 | V.A.1 | AJOUT L6 ; insérer après R263 (cas d'une base de F, non fusionné) ; énoncé + preuve (Annexe A) |  |
| R393 | Droite 𝕂x stable par f ⟺ il existe λ tel que f(x) = λx | exemple | L6:p16 | V.A.1 | AJOUT L6 ; renvoi après la ligne précédente ; corrigé |  |
| R394 | Sous-espace cyclique E_x = Vect{f^k(x), k ∈ ℕ} : plus petit sous-espace stable contenant x | définition | L6:p16 | V.A.1 | AJOUT L6 ; insérer avant les renvois R264-R267 ; présenté en exemple dans la source, réutilisé en VIII.B.2 |  |
| R395 | Base fixée : Vect(e_1,…,e_p) stable ⟺ bloc inférieur gauche nul ; Vect(e_{p+1},…,e_n) stable ⟺ bloc supérieur droit nul | théorème | L6:p16-17 | V.B.1 | AJOUT L6 ; insérer après R276 ; énoncé + preuve p17 (Annexe A) ; le second point est absent du cours, le premier est lu dans une base fixée (R274 : toute base adaptée), non fusionné ; blocs (A B ; D C) |  |
| R396 | Interprétation du bloc inférieur droit C : matrice de l'endomorphisme induit par q ∘ f sur G ; cas B = 0 | remarque | L6:p17 | V.B.1 | AJOUT L6 ; insérer après la ligne précédente ; projection sur G parallèlement à F notée q ; le bloc A est déjà traité (R276) |  |
| R397 | Matrice triangulaire supérieure ⟺ chaque Vect(e_1,…,e_i) est stable ; matrice de la réciproque | exemple | L6:p17 | V.B.1 | AJOUT L6 ; renvoi après R278 ; corrigé |  |
| R398 | E = ⊕ F_i : tous les F_i stables ⟺ matrice diagonale par blocs ; A_i matrice de l'endomorphisme induit sur F_i | théorème | L6:p17-18 | V.B.2 | AJOUT L6 ; insérer après R280 (sens direct seulement, non fusionné) ; énoncé + preuve p18 (Annexe A) |  |
| R399 | Matrice diagonale ⟺ chaque droite Vect(e_i) est stable | exemple | L6:p18 | V.B.2 | AJOUT L6 ; renvoi après la ligne précédente |  |

# Passages sources

## L6 p. 15
## III Sous-espaces stables et endomorphismes induits
Dans toute la suite du chapitre, sauf mention plus précise, $u$ désigne un endomorphisme de $E$.

### 1 Définitions
**Définition 4.** Un sous-espace vectoriel $F$ de $E$ est dit **stable** par $u$ si $u(F)\subset F$. (Renvoi : Exo 2.12.)

**Notation.** Lorsque $F$ est stable par $u$, on dit aussi que $u$ **stabilise** $F$.

**Remarques**
- Les sous-espaces vectoriels $\{0\}$ et $E$ sont stables par tout endomorphisme.
- L'intersection et la somme de sous-espaces vectoriels stables par $u$ sont stables par $u$.
- Le noyau et l'image de $u$ sont stables par $u$. Plus généralement, tout sous-espace vectoriel inclus dans le noyau de $u$ ou contenant l'image de $u$ est stable par $u$.

**Ex. 21.** Une homothétie de $E$ stabilise tous les sous-espaces vectoriels de $E$. Ce sont d'ailleurs les seuls endomorphismes possédant cette propriété (cf. question 2(a) de l'exercice 2.15).

**Ex. 22.** Il existe des endomorphismes de $E$ ne stabilisant que $\{0\}$ et $E$. C'est par exemple le cas d'une rotation vectorielle $r$ d'angle $\theta\notin\pi\mathbb Z$ du plan euclidien $\mathbb R^2$, c'est-à-dire : $r:\mathbb R^2\to\mathbb R^2,\;\begin{pmatrix}x\\y\end{pmatrix}\mapsto R_\theta\begin{pmatrix}x\\y\end{pmatrix}$ avec $R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$.
En effet, supposons que $r$ stabilise un sous-espace vectoriel de $\mathbb R^2$ différent de $\{0\}$ et $\mathbb R^2$, alors il s'agit d'une droite. En notant $u$ un vecteur directeur de cette droite, on a $r(u)\in\mathrm{Vect}(u)$, d'où l'existence d'un réel $\lambda$ tel que $r(u)=\lambda u$. Le vecteur $u$ est alors dans le noyau de la matrice $R_\theta-\lambda I_2$, qui est par conséquent non inversible. Or, on a :
$$R_\theta-\lambda I_2=\begin{pmatrix}\cos\theta-\lambda&-\sin\theta\\\sin\theta&\cos\theta-\lambda\end{pmatrix}\quad\text{puis}\quad\det(R_\theta-\lambda I_2)=\underbrace{(\cos\theta-\lambda)^2}_{\ge0}+\underbrace{\sin^2\theta}_{>0}>0,$$
ce qui est contradictoire.

**Proposition 11.** Si deux endomorphismes $u$ et $v$ commutent, c'est-à-dire si $u\circ v=v\circ u$, alors les sous-espaces vectoriels $\mathrm{Ker}\,v$ et $\mathrm{Im}\,v$ sont stables par $u$.

**Démonstration.** Supposons que $u$ et $v$ commutent.
- Soit $x\in\mathrm{Ker}\,v$ ; on a $v(u(x))=(v\circ u)(x)=(u\circ v)(x)=u(0)=0$ par linéarité de $u$, donc $u(x)\in\mathrm{Ker}\,v$. Ainsi, $\mathrm{Ker}\,v$ est stable par $u$.
- En utilisant le fait que $u$ et $v$ commutent, on a $u(\mathrm{Im}\,v)=\mathrm{Im}(u\circ v)=\mathrm{Im}(v\circ u)\subset\mathrm{Im}\,v$, d'où le caractère stable de $\mathrm{Im}\,v$ par $u$. $\square$

## L6 p. 16
**Proposition 12.** Soit $(e_i)_{i\in I}$ une famille génératrice de $F$. Alors $F$ est stable par $u$ si, et seulement si : $\forall i\in I\;\;u(e_i)\in F.$

**Démonstration.** Puisque $F=\mathrm{Vect}\{e_i\mid i\in I\}$, on a $u(F)=\mathrm{Vect}\{u(e_i)\mid i\in I\}$. Par conséquent, on a $u(F)\subset F$ si, et seulement si, $\forall i\in I\;u(e_i)\in F$. $\square$

**Ex. 23.** Soit $x$ un vecteur non nul de $E$. La droite $\mathbb Kx$ est stable par $u$ si, et seulement si, $u(x)\in\mathbb Kx$, *i.e.* s'il existe $\lambda\in\mathbb K$ tel que $u(x)=\lambda x$. Dans ce cas, si $\lambda\ne0$, c'est-à-dire si $x\notin\mathrm{Ker}\,u$, alors $u(\mathbb Kx)=\mathbb Kx$.

**Ex. 24.** Pour $u\in\mathcal L(E)$ et $x\in E$, le sous-espace vectoriel : $E_x=\mathrm{Vect}\{u^k(x)\mid k\in\mathbb N\}$ est stable par $u$. C'est le plus petit sous-espace vectoriel de $E$ stable par $u$ contenant $x$ ; on l'appelle **sous-espace cyclique engendré par $x$**.

**Définition 5.** Soit $F$ un sous-espace vectoriel stable par $u$. On appelle **endomorphisme induit** par $u$ sur $F$ l'endomorphisme $u_F\in\mathcal L(F)$ défini par : $\forall x\in F\;\;u_F(x)=u(x).$

**Attention.** Ne pas confondre *endomorphisme induit* et *restriction*. On ne peut parler d'endomorphisme induit par $u$ sur $F$ que si $F$ est stable par $u$. Dans le cas où $F$ est stable par $u$, on distinguera soigneusement :
- l'endomorphisme induit $u_F$, qui est un endomorphisme de $F$ ;
- la restriction $u_{|F}$ qui est une application linéaire de $F$ vers $E$.

**Remarque.** L'image de $u_F$ est égale à $u(F)$ et son noyau à $F\cap\mathrm{Ker}\,u$.

### 2 Stabilité et écriture par blocs
Dans cette partie, $E$ est supposé de dimension finie.

**Proposition 13 (Traduction matricielle de la stabilité).** Soit $\mathcal B=(e_1,\dots,e_n)$ une base de $E$ et $u\in\mathcal L(E)$. Si l'on écrit : $\mathrm{Mat}_{\mathcal B}(u)=\begin{pmatrix}A&C\\B&D\end{pmatrix}$ avec $A\in\mathcal M_r(\mathbb K)$, alors :
- $\mathrm{Vect}(e_1,\dots,e_r)$ est stable par $u$ si, et seulement si, $B=0$ ;
- $\mathrm{Vect}(e_{r+1},\dots,e_n)$ est stable par $u$ si, et seulement si, $C=0$.

## L6 p. 17
**Démonstration.** Notons $F=\mathrm{Vect}(e_1,\dots,e_r)$. Pour $x\in E$, si l'on écrit $\mathrm{Mat}_{\mathcal B}(x)=\begin{pmatrix}X\\Y\end{pmatrix}$ avec $(X,Y)\in\mathbb K^r\times\mathbb K^{n-r}$, l'appartenance de $x$ à $F$ se traduit par $Y=0$. Pour $x\in F$, on a :
$$\mathrm{Mat}_{\mathcal B}(u(x))=\begin{pmatrix}A&C\\B&D\end{pmatrix}\begin{pmatrix}X\\0\end{pmatrix}=\begin{pmatrix}AX\\BX\end{pmatrix}\quad\text{donc}\quad u(x)\in F\iff BX=0.$$
Le sous-espace vectoriel $F$ est donc stable par $u$ si, et seulement si, $BX=0$ pour tout $X\in\mathbb K^r$, autrement dit $B=0$. Démonstration analogue pour la stabilité de $\mathrm{Vect}(e_{r+1},\dots,e_n)$. $\square$

**Remarques.** Reprenons les notations de la proposition et notons : $F=\mathrm{Vect}(e_1,\dots,e_r)$ et $G=\mathrm{Vect}(e_{r+1},\dots,e_n)$.
- Dans le cas où $B=0$,
  - $A$ est la matrice dans la base $(e_1,\dots,e_r)$ de $F$ de l'endomorphisme induit $u_F$ ;
  - l'interprétation de $D$ est plus délicate : en notant $p\in\mathcal L(E)$ la projection sur $G$ parallèlement à $F$, alors $D$ est la matrice dans la base $(e_{r+1},\dots,e_n)$ de $G$ de l'endomorphisme induit par $p\circ u$ sur $G$.
- De même, dans le cas où $C=0$, $D$ est la matrice dans la base $(e_{r+1},\dots,e_n)$ de l'endomorphisme induit par $u$ sur $G$.

**Ex. 25.** Soit $\mathcal B=(e_1,\dots,e_n)$ une base de $E$, et $u\in\mathcal L(E)$.
- La matrice de $u$ dans la base $\mathcal B$ est triangulaire supérieure si, et seulement si : $\forall i\in[\![1,n]\!]\;\;u(e_i)\in\mathrm{Vect}(e_1,\dots,e_i)$, c'est-à-dire si, et seulement si, $u$ laisse stable chacun des $F_i=\mathrm{Vect}(e_1,\dots,e_i)$.
- On retrouve le fait que, si $\mathrm{Mat}_{\mathcal B}(u)$ est triangulaire supérieure et si $u$ est bijectif, alors $\mathrm{Mat}_{\mathcal B}(u^{-1})$ est également triangulaire supérieure. En effet, si c'est le cas, alors pour tout $i\in[\![1,n]\!]$, on a $u(F_i)\subset F_i$ puis, comme $u$ est bijectif, $\dim u(F_i)=\dim F_i$ donc $u(F_i)=F_i$ et enfin $F_i=u^{-1}(u(F_i))=u^{-1}(F_i)$.

**Proposition 14.** Soit $E$ de dimension finie tel que $E=\bigoplus_{i=1}^pE_i$. Si $\mathcal B$ est une base adaptée à cette décomposition, alors l'endomorphisme $u$ stabilise chaque $E_i$ si, et seulement si, sa matrice dans la base $\mathcal B$ est diagonale par blocs :
$$\begin{pmatrix}A_1&&(0)\\&\ddots&\\(0)&&A_p\end{pmatrix},$$
où, pour tout $i\in[\![1,p]\!]$, la matrice $A_i$ est carrée de taille $\dim E_i$. Dans ce cas, chacun des blocs diagonaux $A_i$ est la matrice de l'endomorphisme induit par $u$ sur $E_i$ dans la base de $E_i$ extraite de $\mathcal B$.

## L6 p. 18
**Démonstration.** Pour $i\in[\![1,p]\!]$, notons $\mathcal B_i$ la base de $E_i$ extraite de $\mathcal B$ ; le sous-espace $E_i$ est alors stable par $u$ si, et seulement si, les vecteurs de $\mathcal B_i$ ont pour image par $u$ un vecteur de $E_i$, c'est-à-dire une combinaison linéaire de vecteurs de $\mathcal B_i$. D'où l'équivalence annoncée et l'interprétation des blocs diagonaux $A_i$. $\square$

**Ex. 26.** Soit $\mathcal B=(e_1,\dots,e_n)$ une base de $E$, et $u\in\mathcal L(E)$. La matrice de $u$ dans la base $\mathcal B$ est diagonale si, et seulement si, $u$ stabilise chaque droite $\mathrm{Vect}(e_i)$ pour $i\in[\![1,n]\!]$.

## IV Polynômes d'endomorphismes / de matrices carrées
### 1 Endomorphismes / matrices nilpotent(e)s
**Rappel : itérés d'un endomorphisme, puissances d'une matrice carrée.** Étant donné $u\in\mathcal L(E)$ et $k\in\mathbb N$, on définit l'itéré $k$-ième de $u$, noté $u^k$, par récurrence : $u^0=\mathrm{Id}_E$ et $\forall k\in\mathbb N\;\;u^{k+1}=u\circ u^k$. On dispose des règles de compatibilité suivantes : $\forall(k,\ell)\in\mathbb N^2\;\;u^k\circ u^\ell=u^\ell\circ u^k=u^{k+\ell}$. Tout cela s'adapte à une matrice $A\in\mathcal M_n(\mathbb K)$ en remplaçant la composition par le produit matriciel (avec, bien sûr, $A^0=I_n$).

**Définition 6.** Un endomorphisme $u\in\mathcal L(E)$ est dit **nilpotent** s'il existe $k\in\mathbb N$ tel que $u^k=0$. Le plus petit de ces entiers est alors appelé **indice de nilpotence** de $u$. On a la même définition pour une matrice carrée $A\in\mathcal M_n(\mathbb K)$. (Renvoi : Exo 2.18.)

**Remarques**
- Si $u$ est injectif, alors, comme composée d'injections, chaque itéré de $u$ l'est aussi. De même, si $u$ est surjectif, chaque itéré de $u$ l'est aussi. Par conséquent, si $E$ n'est pas l'espace nul, un endomorphisme nilpotent n'est ni injectif ni surjectif.
- Rappelons que $u^0=\mathrm{Id}_E$. Par conséquent, sauf si $E$ est l'espace nul, un indice de nilpotence vaut au moins $1$.
- Si $u$ est nilpotent d'indice $p$, alors par linéarité de $u$, on a $\forall k\ge p\;\;u^k=0$.
- Étudier la nilpotence d'une matrice $A\in\mathcal M_n(\mathbb K)$ revient à étudier la nilpotence de son endomorphisme canoniquement associé.

**Ex. 27.** L'endomorphisme nul est nilpotent. Si $E$ n'est pas l'espace nul, son indice de nilpotence vaut $1$.

**Ex. 28.** Pour tout $(i,j)\in[\![1,n]\!]^2$ tel que $i\ne j$, la matrice élémentaire $E_{i,j}$ est non nulle et vérifie $E_{i,j}^2=0$, elle est donc nilpotente d'indice $2$.
