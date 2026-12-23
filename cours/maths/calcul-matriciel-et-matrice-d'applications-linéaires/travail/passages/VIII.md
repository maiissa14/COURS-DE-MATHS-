# Partie VIII : lignes du tableau

| R307 | Matrice de passage d'une base à une autre | définition | L4:p2,L5:p15,L6:p19-20 | VIII.A.1 | mixte |
| R308 | La matrice de passage de B à B' est la matrice de l'identité de (E,B') dans (E,B) + preuve | proposition | L4:p2,L5:p15,L6:p20 | VIII.A.1 | mixte ; preuve de L6 |
| R309 | Écriture immédiate depuis la base canonique | remarque | L5:p15 | VIII.A.1 | garder L5 |
| R310 | Ex. 19 : deux matrices de passage dans R^2 | exemple | L5:p15 | VIII.A.1 | garder L5 |
| R311 | Exemple 18 : matrice de passage dans R^2 | exemple | L6:p20 | VIII.A.1 | garder L6 |
| R312 | Inversibilité et inverse d'une matrice de passage + deux preuves | proposition | L4:p2,L5:p16,23,L6:p20 | VIII.A.2 | mixte ; preuves de L5 et L6 |
| R313 | Relation entre trois bases : produit de deux matrices de passage + preuve | proposition | L6:p20-21 | VIII.A.2 | HP PTSI ; garder L6 |
| R314 | Toute matrice inversible est une matrice de passage (de B vers B', de B' vers B) | remarque | L5:p16 | VIII.A.2 | garder L5 (avec justification) |
| R315 | Exemple 19 : matrice de passage entre deux bases de R^3 | exemple | L6:p21 | VIII.A.2 | garder L6 ; utilise la relation entre trois bases (HP PTSI) |
| R316 | Changement de base pour un vecteur : X = PX' + deux preuves | théorème | L4:p2,L5:p15,23,L6:p21 | VIII.B.1 | garder L5 ; L4 écrit la forme équivalente avec l'inverse de P : à donner aussi ; preuves de L5 et L6 |
| R317 | Sens de la matrice de passage : anciennes coordonnées en fonction des nouvelles | mise en garde | L5:p16,L6:p20-21 | VIII.B.1 | garder L5 |
| R318 | Changement de bases pour une application linéaire + deux preuves | théorème | L4:p2,L5:p16,L6:p22 | VIII.B.2 | mixte ; preuves de L5 et L6 |
| R319 | Changement de base pour un endomorphisme | corollaire | L4:p2,L5:p17,L6:p22 | VIII.B.3 | mixte |
| R320 | Exemple 20 : matrice d'un endomorphisme de R^3 dans une base où elle est diagonale | exemple | L6:p22-23 | VIII.B.3 | garder L6 |
| R321 | Mini-exercices : changement de base dans R^2 et R^3 (2 énoncés) | exercice | L6:p23-24 | VIII.B.3 | garder L6 ; sans correction : à signaler |
| R322 | Matrices semblables | définition | L4:p2,L5:p17,L6:p23 | VIII.C.1 | mixte |
| R323 | La similitude est réflexive, symétrique et transitive | proposition | L6:p23 | VIII.C.1 | HP PTSI ; garder L6 ; sans preuve dans la source (« bon exercice ») ; à signaler |
| R324 | Deux matrices qui représentent le même endomorphisme sont semblables + preuve | proposition | L4:p2,L5:p17 | VIII.C.2 | garder L5 (preuve dans la remarque) |
| R325 | Une matrice semblable à la matrice de u est la matrice de u dans une autre base + preuve | proposition | L4:p2,L5:p18,L6:p23 | VIII.C.2 | garder L5 |
| R326 | Deux matrices semblables représentent le même endomorphisme dans deux bases | remarque | L5:p18,L6:p23 | VIII.C.2 | mixte (reformulation des deux propositions précédentes) |
| R327 | Puissances de deux matrices semblables + preuve | proposition | L5:p17,18 | VIII.C.3 | garder L5 ; deux preuves : calcul (p.17) et endomorphismes (Ex. 20, p.18) ; intérêt pour calculer A^k |
| R328 | Ex. 21 : une matrice telle que A² = A est semblable à une matrice diagonale de 1 et de 0 (projecteur) | exemple | L5:p18 | VIII.C.3 | garder L5 ; ERREUR (E au lieu de K^n) |
| R329 | Ex. 22 : une matrice telle que A² = I_n est semblable à une matrice diagonale de 1 et de -1 (symétrie) | exemple | L5:p18 | VIII.C.3 | garder L5 |

# Passages sources

## L4 p. 2
**Calcul de l'image d'un vecteur, matrice représentative d'une composée**

**Théorème 19.5.—** Soit $E$, $F$, $G$ des $\mathbb{K}$-espaces vectoriels de dimensions finies rapportés aux bases $\mathcal{E}$, $\mathcal{F}$, $\mathcal{G}$. Étant donné $a\in\mathcal{L}(E,F)$, $b\in\mathcal{L}(F,G)$ et $x\in E$, on a :
- $\mathsf{M}_{\mathcal{F}}(a(x))=\mathsf{M}_{\mathcal{E},\mathcal{F}}(a)\times\mathsf{M}_{\mathcal{E}}(x)$
- $\mathsf{M}_{\mathcal{E},\mathcal{G}}(b\circ a)=\mathsf{M}_{\mathcal{F},\mathcal{G}}(b)\times\mathsf{M}_{\mathcal{E},\mathcal{F}}(a)$

**Théorème 19.6.— Caractérisation matricielle des isomorphismes —.** Soit $E$ et $F$ des $\mathbb{K}$-espaces vectoriels de même dimension $n$, de bases respectives $\mathcal{E}$ et $\mathcal{F}$ et $a\in\mathcal{L}(E,F)$. On note $A=\mathsf{M}_{\mathcal{E},\mathcal{F}}(a)$. Alors :
$a$ est un isomorphisme de $E$ sur $F$ si et seulement si $A$ est inversible.
En ce cas $\mathsf{M}_{\mathcal{F},\mathcal{E}}(a^{-1})=A^{-1}$.

**Formules de changement de bases**

**Définition :** Soit $\mathcal{E}$ et $\mathcal{E}'$ deux bases d'un espace vectoriel de dimension finie $E$. On appelle **matrice de passage** de la base $\mathcal{E}$ vers la base $\mathcal{E}'$, et on note $P_{\mathcal{E}\to\mathcal{E}'}$ la matrice représentative de $\mathcal{E}'$ dans la base $\mathcal{E}$. On a : $P_{\mathcal{E}\to\mathcal{E}'}=\mathsf{M}_{\mathcal{E}}(\mathcal{E}')=\mathsf{M}_{\mathcal{E}',\mathcal{E}}(id_E)$

**Remarque :** en particulier, $P_{\mathcal{E}\to\mathcal{E}'}$ est inversible et $\left(P_{\mathcal{E}\to\mathcal{E}'}\right)^{-1}=P_{\mathcal{E}'\to\mathcal{E}}$

**Théorème 19.7.— Formules de changement de base —.** Soit $E$, $F$ des $\mathbb{K}$-espaces vectoriels de dimensions finies, $\mathcal{E},\mathcal{E}'$ deux bases de $E$, $\mathcal{F},\mathcal{F}'$ deux bases de $F$, $P=P_{\mathcal{E}\to\mathcal{E}'}$ et $Q=P_{\mathcal{F}\to\mathcal{F}'}$.
- Soit $x\in E$. On note $X=\mathsf{M}_{\mathcal{E}}(x)$, $X'=\mathsf{M}_{\mathcal{E}'}(x)$. Alors $X'=P^{-1}\times X$.
- Soit $a\in\mathcal{L}(E)$. On note $A=\mathsf{M}_{\mathcal{E}}(a)$, $A'=\mathsf{M}_{\mathcal{E}'}(a)$. Alors $A'=P^{-1}\times A\times P$.
- Soit $a\in\mathcal{L}(E,F)$. On note $A=\mathsf{M}_{\mathcal{E},\mathcal{F}}(a)$, $A'=\mathsf{M}_{\mathcal{E}',\mathcal{F}'}(a)$. Alors $A'=Q^{-1}\times A\times P$.

**Définition :** $A,B\in\mathcal{M}_n(\mathbb{K})$ sont dites **semblables** s'il existe $P\in\mathrm{GL}_n(\mathbb{K})$ tel que $B=P^{-1}\times A\times P$.

**Remarque :** les matrices représentatives d'un endomorphisme dans des bases différentes sont semblables. Inversement, deux matrices $A$ et $B$ sont semblables si elles représentent le même endomorphisme de $\mathbb{K}^n$ dans des bases différentes.

## Noyau et image d'une matrice

**Application linéaire $a$ canoniquement associée à une matrice**

**Proposition-Définition 19.8.—** Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$ et $a:\mathbb{K}^p\to\mathbb{K}^n$ l'application définie par $\forall(x_1,\dots,x_p)\in\mathbb{K}^p$, $a(x_1,\dots,x_p)=(y_1,\dots,y_n)$, où les coefficients $y_1,\dots,y_n$ de l'image sont obtenus grâce à la relation matricielle
$$\begin{pmatrix}a_{1,1}&\cdots&a_{1,p}\\\vdots&&\vdots\\a_{n,1}&\cdots&a_{n,p}\end{pmatrix}\times\begin{pmatrix}x_1\\\vdots\\x_p\end{pmatrix}=\begin{pmatrix}y_1\\\vdots\\y_n\end{pmatrix}$$
Alors $a:\mathbb{K}^p\to\mathbb{K}^n$ est une application linéaire, dite **canoniquement associée** à $A$.

## L5 p. 15
## III Changements de bases
### 1 Matrice de changement de base

Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension $n$.

**Définition 7.** Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$. On appelle **matrice de passage** de $\mathcal{B}$ à $\mathcal{B}'$ la matrice de la famille $\mathcal{B}'$ dans la base $\mathcal{B}$.

**Notation** Dans la suite, la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$ sera notée $\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}$.

**Remarques**
- Une matrice de passage est toujours une matrice carrée.
- On a, par définition, $\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}=\mathrm{Mat}_{\mathcal{B}}(\mathcal{B}')$. Ainsi :
  - la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$ s'obtient en écrivant, colonne par colonne, les coordonnées, dans la base $\mathcal{B}$, des vecteurs de la base $\mathcal{B}'$ ;
  - on a aussi $\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}=\mathrm{Mat}_{\mathcal{B}}(\mathrm{Id}_E(\mathcal{B}'))=\mathrm{Mat}_{\mathcal{B}',\mathcal{B}}(\mathrm{Id}_E)$.

**Ex. 19.** Dans $\mathbb{R}^2$, notons $\mathcal{B}_0=(e_1,e_2)$ la base canonique et $\mathcal{B}=(u_1,u_2)$ avec $u_1=\begin{pmatrix}3\\2\end{pmatrix}$ et $u_2=\begin{pmatrix}1\\-1\end{pmatrix}$. Les vecteurs $u_1$ et $u_2$ n'étant pas colinéaires, $\mathcal{B}$ est bien une base de $\mathbb{R}^2$.
- La matrice de passage $\mathcal{P}_{\mathcal{B}_0\to\mathcal{B}}$ s'écrit immédiatement : $\mathcal{P}_{\mathcal{B}_0\to\mathcal{B}}=\begin{pmatrix}3&1\\2&-1\end{pmatrix}$.
- Pour déterminer la matrice de passage $\mathcal{P}_{\mathcal{B}\to\mathcal{B}_0}$, décomposons $e_1$ et $e_2$ dans la base $\mathcal{B}$ : $e_1=\frac15(u_1+2u_2)$ et $e_2=\frac15(u_1-3u_2)$. Par suite, on a $\mathcal{P}_{\mathcal{B}\to\mathcal{B}_0}=\dfrac15\begin{pmatrix}1&1\\2&-3\end{pmatrix}$.

**Remarque** Dans $\mathbb{K}^n$, les vecteurs sont le plus souvent donnés par leur écriture dans la base canonique $\mathcal{B}_0$ ; comme on le voit sur l'exemple précédent, l'écriture d'une matrice de passage du type $\mathcal{P}_{\mathcal{B}_0\to\mathcal{B}}$ se fait alors sans aucun calcul.
Cette remarque vaut aussi pour $\mathbb{K}_n[X]$ et $\mathcal{M}_{n,p}(\mathbb{K})$.

Cette matrice permet d'écrire les **formules de changement de base**.

**Proposition 21.** Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$ et $x\in E$. Si l'on note $X=\mathrm{Mat}_{\mathcal{B}}(x)$, $X'=\mathrm{Mat}_{\mathcal{B}'}(x)$ et $P=\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}$, alors on a $X=PX'$.
Démonstration page 863

**Principe de démonstration.** Partir de l'expression de $x$ dans la base $\mathcal{B}'$, puis exprimer chaque vecteur de $\mathcal{B}'$ dans la base $\mathcal{B}$.

## L5 p. 16
**Attention** En conservant les notations précédentes, on retiendra que la matrice de passage $\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}$ :
- donne les coordonnées des vecteurs de $\mathcal{B}'$ dans la base $\mathcal{B}$ ;
- mais permet d'obtenir les coordonnées dans $\mathcal{B}$ d'un vecteur de $E$ à partir de ses coordonnées dans $\mathcal{B}'$, et non l'inverse.

**Proposition 22.** Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$. La matrice de passage $\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}$ est inversible et :
$$\left(\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}\right)^{-1}=\mathcal{P}_{\mathcal{B}'\to\mathcal{B}}.$$
Démonstration page 863

**Remarques** Soit $A\in\mathcal{GL}_n(\mathbb{K})$ et $\mathcal{B}$ est une base de $E$.
- Il existe une base $\mathcal{B}'$ de $E$ telle que $A=\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}$. En effet, si l'on considère $\mathcal{B}'$ la famille dont la matrice dans la base $\mathcal{B}$ est $A$ (i.e. la famille dont le $j$-ème vecteur a pour coordonnées dans $\mathcal{B}$ la $j$-ème colonne de $A$), alors $\mathcal{B}'$ est une base de $E$ car $A$ est inversible, et l'on a $A=\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}$.
- Il existe une base $\mathcal{B}'$ de $E$ telle que $A=\mathcal{P}_{\mathcal{B}'\to\mathcal{B}}$. En effet, selon le premier point, on peut considérer $\mathcal{B}'$ une base de $E$ telle que $A^{-1}=\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}$. D'après la proposition 22, on a alors $A=\mathcal{P}_{\mathcal{B}'\to\mathcal{B}}$.

### 2 Changement de bases et applications linéaires
**Cas général**

**Proposition 23.** Soit $E$ et $F$ deux $\mathbb{K}$-espaces vectoriels de dimension finie ainsi que $u\in\mathcal{L}(E,F)$. Soit $\mathcal{B}_E$ et $\mathcal{B}'_E$ deux bases de $E$, ainsi que $\mathcal{B}_F$ et $\mathcal{B}'_F$ deux bases de $F$.
Si l'on note : $A=\mathrm{Mat}_{\mathcal{B}_E,\mathcal{B}_F}(u)$, $A'=\mathrm{Mat}_{\mathcal{B}'_E,\mathcal{B}'_F}(u)$, $P=\mathcal{P}_{\mathcal{B}_E\to\mathcal{B}'_E}$ et $Q=\mathcal{P}_{\mathcal{B}_F\to\mathcal{B}'_F}$, alors on a :
$$A'=Q^{-1}AP.$$

**Démonstration.** Soit $x\in E$. Notons : $X=\mathrm{Mat}_{\mathcal{B}_E}(x)$, $X'=\mathrm{Mat}_{\mathcal{B}'_E}(x)$, $Y=\mathrm{Mat}_{\mathcal{B}_F}(u(x))$ et $Y'=\mathrm{Mat}_{\mathcal{B}'_F}(u(x))$.
- Par définition de la matrice $A$, on a $Y=AX$. D'autre part, par définition des matrices $P$ et $Q$, on a : $X=PX'$ et $Y=QY'$. La relation $Y=AX$ s'écrit donc $QY'=APX'$, ou encore $Y'=Q^{-1}APX'$.
- D'autre part, par définition de la matrice $A'$, on a $Y'=A'X'$. On obtient donc : $A'X'=Q^{-1}APX'.$
Le vecteur $x$ ayant été pris quelconque dans $E$, cette relation est vraie pour toute matrice $X'\in\mathcal{M}_{p,1}(\mathbb{K})$ (en notant $p=\dim E$). On en déduit l'égalité des applications linéaires canoniquement associées aux matrices $A'$ et $Q^{-1}AP$, donc des matrices elles-mêmes : $A'=Q^{-1}AP.$ $\square$

## L5 p. 17
**Cas des endomorphismes**

Le résultat suivant est un cas particulier de la proposition 23.

**Corollaire 24.** Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie et $u\in\mathcal{L}(E)$. Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$. Si l'on note : $A=\mathrm{Mat}_{\mathcal{B}}(u)$, $A'=\mathrm{Mat}_{\mathcal{B}'}(u)$ et $P=\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}$, alors on a : $A'=P^{-1}AP.$

### 3 Matrices semblables

**Définition 8.** Soit $(A,B)\in\mathcal{M}_n(\mathbb{K})^2$. On dit que $A$ et $B$ sont **semblables** s'il existe une matrice $P\in\mathcal{GL}_n(\mathbb{K})$ telle que $B=P^{-1}AP$.

**Remarques**
- Soit $A\in\mathcal{M}_n(\mathbb{K})$. Si $P\in\mathcal{GL}_n(\mathbb{K})$ et $B\in\mathcal{M}_n(\mathbb{K})$ vérifient $A=PBP^{-1}$, alors l'associativité du produit matriciel donne, pour tout $k\in\mathbb{N}^*$ :
$$A^k=(PBP^{-1})^k=\underbrace{(PBP^{-1})\cdots(PBP^{-1})}_{k\text{ facteurs}}=PB\underbrace{(P^{-1}P)}_{=I_n}B\cdots B\underbrace{(P^{-1}P)}_{=I_n}BP^{-1}=PB^kP^{-1}.$$
Si $B^k$ est aisée à calculer (par exemple si elle est diagonale), cela offre un moyen efficace de calculer $A^k$.
- Une récurrence permet d'établir rigoureusement : $\forall k\in\mathbb{N}\quad A^k=PB^kP^{-1}$.

**Interprétation en termes de matrices d'endomorphismes**

**Remarque** Si $u$ est un endomorphisme de $E$ de dimension finie, et si $A$ et $B$ représentent toutes deux l'endomorphisme $u$, alors $A$ et $B$ sont semblables. En effet, si $\mathcal{B}$ et $\mathcal{B}'$ sont deux bases de $E$ telles que $A=\mathrm{Mat}_{\mathcal{B}}(u)$ et $B=\mathrm{Mat}_{\mathcal{B}'}(u)$, alors on a $B=P^{-1}AP$ avec $P=\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}$.

Le résultat suivant donne en quelque sorte la réciproque de la remarque précédente.

## L5 p. 18
**Proposition 25.** Soit $A\in\mathcal{M}_n(\mathbb{K})$ et $u\in\mathcal{L}(E)$. Supposons que $\mathcal{B}$ soit une base de $E$ telle que $A=\mathrm{Mat}_{\mathcal{B}}(u)$. Si $B\in\mathcal{M}_n(\mathbb{K})$ est une matrice semblable à $A$, alors il existe une base $\mathcal{B}'$ de $E$ telle que $B=\mathrm{Mat}_{\mathcal{B}'}(u)$.

**Démonstration.** Les matrices $A$ et $B$ étant semblables, on peut considérer $P\in\mathcal{GL}_n(\mathbb{K})$ telle que $B=P^{-1}AP$. Soit alors $\mathcal{B}'$ la base de $E$ tel que $\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}=P$ (cf. remarque de la page 856). D'après la formule de changement de base pour les endomorphismes (cf. corollaire 24 de la page précédente), on a :
$$\mathrm{Mat}_{\mathcal{B}'}(u)=P^{-1}AP\quad\text{et donc}\quad B=\mathrm{Mat}_{\mathcal{B}'}(u).\quad\square$$

**Remarque** C'est essentiellement comme cela qu'il faut comprendre le fait que deux matrices sont semblables : elles représentent le même endomorphisme dans deux bases différentes.

**Ex. 20.** Retrouvons, à l'aide des endomorphismes, le fait que si $A\in\mathcal{M}_n(\mathbb{K})$ et $B\in\mathcal{M}_n(\mathbb{K})$ vérifient $A=PBP^{-1}$ avec $P\in\mathcal{GL}_n(\mathbb{K})$, alors on a : $\forall k\in\mathbb{N}\quad A^k=PB^kP^{-1}$ (ce qui a été obtenu de manière calculatoire dans une remarque de la page précédente). Notons $u\in\mathcal{L}(\mathbb{K}^n)$ l'endomorphisme canoniquement associé à $A$. Si $\mathcal{B}$ est la base de $\mathbb{K}^n$ telle que $P=\mathcal{P}_{\mathcal{B}_0\to\mathcal{B}}$ ($\mathcal{B}_0$ désignant la base canonique), alors on a $B=\mathrm{Mat}_{\mathcal{B}}(u)$.
Pour $k\in\mathbb{N}$, on a alors $A^k=\mathrm{Mat}_{\mathcal{B}_0}(u^k)$ et $B^k=\mathrm{Mat}_{\mathcal{B}}(u^k)$. Par suite, la formule de changement de base pour les endomorphismes donne $A^k=PB^kP^{-1}$.

**Ex. 21.** Soit $A\in\mathcal{M}_n(\mathbb{K})$ vérifiant $A^2=A$. En notant $p\in\mathcal{L}(\mathbb{K}^n)$ l'endomorphisme canoniquement associé à $A$, on a $p^2=p$, autrement dit $p$ est un projecteur. Par suite, les deux sous-espaces vectoriels $\mathrm{Ker}(p-\mathrm{Id}_{\mathbb{K}^n})$ et $\mathrm{Ker}(p)$ sont supplémentaires dans $E$. En notant $r=\mathrm{rg}(A)=\mathrm{rg}(p)$, si $\mathcal{B}=(e_1,\dots,e_r,e_{r+1},\dots,e_n)$ est une base de $\mathbb{K}^n$ adaptée à la décomposition $\mathbb{K}^n=\mathrm{Ker}(p-\mathrm{Id}_{\mathbb{K}^n})\oplus\mathrm{Ker}(p)$, on a alors :
$$\mathrm{Mat}_{\mathcal{B}}(p)=D\quad\text{où}\quad D=\mathrm{Diag}(\underbrace{1,\dots,1}_{r\text{ termes}},0,\dots,0).$$
Ainsi, les matrices $A$ et $D$ sont semblables.

**Ex. 22.** Sur le même principe, si $A\in\mathcal{M}_n(\mathbb{K})$ vérifie $A^2=I_n$, alors l'endomorphisme $s$ canoniquement associé à $A$ vérifie $s^2=\mathrm{Id}_{\mathbb{K}^n}$, donc est une symétrie. Par suite, on a :
$$\mathbb{K}^n=\mathrm{Ker}(s-\mathrm{Id}_{\mathbb{K}^n})\oplus\mathrm{Ker}(s+\mathrm{Id}_{\mathbb{K}^n}).$$
Si $\mathcal{B}$ est une base adaptée à cette décomposition, alors on a :
$$\mathrm{Mat}_{\mathcal{B}}(s)=D\quad\text{où}\quad D=\mathrm{Diag}(\underbrace{1,\dots,1}_{p\text{ termes}},-1,\dots,-1)\quad\text{avec}\quad p=\dim\mathrm{Ker}(s-\mathrm{Id}_{\mathbb{K}^n}).$$
Ainsi, les deux matrices $A$ et $D$ sont semblables.

## L5 p. 23
**Proposition 21** Notons $X=\begin{pmatrix}x_1\\\vdots\\x_n\end{pmatrix}$, $X'=\begin{pmatrix}x'_1\\\vdots\\x'_n\end{pmatrix}$ et $P=(p_{i,j})_{1\le i,j\le n}$. On a :
$$x=\sum_{j=1}^{n}x'_je'_j=\sum_{j=1}^{n}x'_j\left(\sum_{i=1}^{n}p_{i,j}e_i\right)=\sum_{i=1}^{n}\left(\sum_{j=1}^{n}p_{i,j}x'_j\right)e_i,$$
ce qui, par unicité de la décomposition dans la base $\mathcal{B}$, donne :
$$\forall i\in[\![1,n]\!]\quad x_i=\sum_{j=1}^{n}p_{i,j}x'_j\quad\text{i.e.}\quad X=PX'.$$

**Proposition 22** On a $\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}=\mathrm{Mat}_{\mathcal{B}',\mathcal{B}}(\mathrm{Id}_E)$ et $\mathcal{P}_{\mathcal{B}'\to\mathcal{B}}=\mathrm{Mat}_{\mathcal{B},\mathcal{B}'}(\mathrm{Id}_E)$. Ainsi on a (cf. proposition 5 de la page 846) :
$$\mathcal{P}_{\mathcal{B}'\to\mathcal{B}}\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}=\mathrm{Mat}_{\mathcal{B},\mathcal{B}'}(\mathrm{Id}_E)\mathrm{Mat}_{\mathcal{B}',\mathcal{B}}(\mathrm{Id}_E)=\mathrm{Mat}_{\mathcal{B}',\mathcal{B}'}(\mathrm{Id}_E\circ\mathrm{Id}_E)=\mathrm{Mat}_{\mathcal{B}'}(\mathrm{Id}_E)=I_n.$$
D'où le résultat, d'après la proposition 15 de la page 852.

## L6 p. 19
En utilisant la commutativité de $\mathbb{K}$, on a
$$f(x)=\left(\sum_{j=1}^{p}a_{1,j}x_j\right)f_1+\cdots+\left(\sum_{j=1}^{p}a_{n,j}x_j\right)f_n.$$
- La matrice colonne des coordonnées de $y=f(x)$ dans la base $(f_1,f_2,\dots,f_n)$ est $\begin{pmatrix}\sum_{j=1}^{p}a_{1,j}x_j\\\sum_{j=1}^{p}a_{2,j}x_j\\\vdots\\\sum_{j=1}^{p}a_{n,j}x_j\end{pmatrix}$.
- Ainsi la matrice $Y=\mathrm{Mat}_{\mathscr{B}'}(f(x))=\begin{pmatrix}\sum_{j=1}^{p}a_{1,j}x_j\\\sum_{j=1}^{p}a_{2,j}x_j\\\vdots\\\sum_{j=1}^{p}a_{n,j}x_j\end{pmatrix}$ n'est autre que $A\begin{pmatrix}x_1\\x_2\\\vdots\\x_p\end{pmatrix}$. $\square$

**Exemple 17.** Soient $E$ un $\mathbb{K}$-espace vectoriel de dimension 3 et $\mathscr{B}=(e_1,e_2,e_3)$ une base de $E$. Soit $f$ l'endomorphisme de $E$ dont la matrice dans la base $\mathscr{B}$ est égale à
$$A=\mathrm{Mat}_{\mathscr{B}}(f)=\begin{pmatrix}1&2&1\\2&3&1\\1&1&0\end{pmatrix}.$$
On se propose de déterminer le noyau de $f$ et l'image de $f$.
Les éléments $x$ de $E$ sont des combinaisons linéaires de $e_1$, $e_2$ et $e_3$ : $x=x_1e_1+x_2e_2+x_3e_3$. On a
$$x\in\mathrm{Ker}f\iff f(x)=0_E\iff\mathrm{Mat}_{\mathscr{B}}(f(x))=\begin{pmatrix}0\\0\\0\end{pmatrix}\iff AX=\begin{pmatrix}0\\0\\0\end{pmatrix}\iff A\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}0\\0\\0\end{pmatrix}$$
$$\iff\begin{cases}x_1+2x_2+x_3=0\\2x_1+3x_2+x_3=0\\x_1+x_2=0\end{cases}$$
On résout ce système par la méthode du pivot de Gauss. On trouve
$$\mathrm{Ker}f=\left\{x_1e_1+x_2e_2+x_3e_3\in E\mid x_1+2x_2+x_3=0\text{ et }x_2+x_3=0\right\}=\left\{\begin{pmatrix}t\\-t\\t\end{pmatrix}\mid t\in\mathbb{K}\right\}=\mathrm{Vect}\left(\begin{pmatrix}1\\-1\\1\end{pmatrix}_{\mathscr{B}}\right)$$
Le noyau est donc de dimension 1. Par le théorème du rang, l'image $\mathrm{Im}f$ est de dimension 2. Les deux premiers vecteurs de la matrice $A$ étant linéairement indépendants, ils engendrent $\mathrm{Im}f$ : $\mathrm{Im}f=\mathrm{Vect}\left(\begin{pmatrix}1\\2\\1\end{pmatrix}_{\mathscr{B}},\begin{pmatrix}2\\3\\1\end{pmatrix}_{\mathscr{B}}\right)$.

### 4.2. Matrice de passage d'une base à une autre

Soit $E$ un espace vectoriel de dimension finie $n$. On sait que toutes les bases de $E$ ont $n$ éléments.

**Définition 5.** Soit $\mathscr{B}$ une base de $E$. Soit $\mathscr{B}'$ une autre base de $E$. On appelle **matrice de passage** de la base $\mathscr{B}$ vers la base $\mathscr{B}'$, et on note $\mathrm{P}_{\mathscr{B},\mathscr{B}'}$, la matrice carrée de taille $n\times n$ dont la $j$-ème colonne est formée des coordonnées du $j$-ème vecteur de la base $\mathscr{B}'$, par rapport à la base $\mathscr{B}$.

On résume en :

## L6 p. 20
$$\boxed{\text{La matrice de passage }\mathrm{P}_{\mathscr{B},\mathscr{B}'}\text{ contient - en colonnes - les coordonnées des vecteurs de la nouvelle base }\mathscr{B}'\text{ exprimés dans l'ancienne base }\mathscr{B}.}$$
C'est pourquoi on note parfois aussi $\mathrm{P}_{\mathscr{B},\mathscr{B}'}$ par $\mathrm{Mat}_{\mathscr{B}}(\mathscr{B}')$.

**Exemple 18.** Soit l'espace vectoriel réel $\mathbb{R}^2$. On considère
$$e_1=\begin{pmatrix}1\\0\end{pmatrix}\quad e_2=\begin{pmatrix}1\\1\end{pmatrix}\qquad\epsilon_1=\begin{pmatrix}1\\2\end{pmatrix}\quad\epsilon_2=\begin{pmatrix}5\\4\end{pmatrix}.$$
On considère la base $\mathscr{B}=(e_1,e_2)$ et la base $\mathscr{B}'=(\epsilon_1,\epsilon_2)$. Quelle est la matrice de passage de la base $\mathscr{B}$ vers la base $\mathscr{B}'$ ? Il faut exprimer $\epsilon_1$ et $\epsilon_2$ en fonction de $(e_1,e_2)$. On calcule que :
$$\epsilon_1=-e_1+2e_2=\begin{pmatrix}-1\\2\end{pmatrix}_{\mathscr{B}}\qquad\epsilon_2=e_1+4e_2=\begin{pmatrix}1\\4\end{pmatrix}_{\mathscr{B}}$$
La matrice de passage est donc :
$$\mathrm{P}_{\mathscr{B},\mathscr{B}'}=\begin{pmatrix}-1&1\\2&4\end{pmatrix}$$
On va interpréter une matrice de passage comme la matrice associée à l'application identité de $E$ par rapport à des bases bien choisies.

**Proposition 11.** La matrice de passage $\mathrm{P}_{\mathscr{B},\mathscr{B}'}$ de la base $\mathscr{B}$ vers la base $\mathscr{B}'$ est la matrice associée à l'identité $\mathrm{id}_E:(E,\mathscr{B}')\to(E,\mathscr{B})$ où $E$ est l'espace de départ muni de la base $\mathscr{B}'$, et $E$ est aussi l'espace d'arrivée, mais muni de la base $\mathscr{B}$ :
$$\boxed{\mathrm{P}_{\mathscr{B},\mathscr{B}'}=\mathrm{Mat}_{\mathscr{B}',\mathscr{B}}(\mathrm{id}_E)}$$
Faites bien attention à l'inversion de l'ordre des bases !

Cette interprétation est un outil fondamental pour ce qui suit. Elle permet d'obtenir les résultats de façon très élégante et avec un minimum de calculs.

*Démonstration.* On pose $\mathscr{B}=(e_1,e_2,\dots,e_n)$ et $\mathscr{B}'=(e'_1,e'_2,\dots,e'_n)$. On considère
$$\mathrm{id}_E:(E,\mathscr{B}')\longrightarrow(E,\mathscr{B}),\quad x\longmapsto\mathrm{id}_E(x)=x$$
On a $\mathrm{id}_E(e'_j)=e'_j=\sum_{i=1}^{n}a_{i,j}e_i$ et $\mathrm{Mat}_{\mathscr{B}',\mathscr{B}}(\mathrm{id}_E)$ est la matrice dont la $j$-ème colonne est formée des coordonnées de $e'_j$ par rapport à $\mathscr{B}$, soit $\begin{pmatrix}a_{1,j}\\a_{2,j}\\\vdots\\a_{n,j}\end{pmatrix}$. Cette colonne est la $j$-ème colonne de $\mathrm{P}_{\mathscr{B},\mathscr{B}'}$. $\square$

**Proposition 12.**
1. La matrice de passage d'une base $\mathscr{B}$ vers une base $\mathscr{B}'$ est inversible et son inverse est égale à la matrice de passage de la base $\mathscr{B}'$ vers la base $\mathscr{B}$ : $\boxed{\mathrm{P}_{\mathscr{B}',\mathscr{B}}=\left(\mathrm{P}_{\mathscr{B},\mathscr{B}'}\right)^{-1}}$
2. Si $\mathscr{B}$, $\mathscr{B}'$ et $\mathscr{B}''$ sont trois bases, alors $\boxed{\mathrm{P}_{\mathscr{B},\mathscr{B}''}=\mathrm{P}_{\mathscr{B},\mathscr{B}'}\times\mathrm{P}_{\mathscr{B}',\mathscr{B}''}}$

*Démonstration.*
1. On a $\mathrm{P}_{\mathscr{B},\mathscr{B}'}=\mathrm{Mat}_{\mathscr{B}',\mathscr{B}}(\mathrm{id}_E)$. Donc, d'après le théorème 5 caractérisant la matrice d'un isomorphisme, $\mathrm{P}^{-1}_{\mathscr{B},\mathscr{B}'}=\left(\mathrm{Mat}_{\mathscr{B}',\mathscr{B}}(\mathrm{id}_E)\right)^{-1}=\mathrm{Mat}_{\mathscr{B},\mathscr{B}'}(\mathrm{id}_E^{-1})$. Or $\mathrm{id}_E^{-1}=\mathrm{id}_E$, donc $\mathrm{P}^{-1}_{\mathscr{B},\mathscr{B}'}=\mathrm{Mat}_{\mathscr{B},\mathscr{B}'}(\mathrm{id}_E)=\mathrm{P}_{\mathscr{B}',\mathscr{B}}$.

## L6 p. 21
2. $\mathrm{id}_E:(E,\mathscr{B}'')\to(E,\mathscr{B})$ se factorise de la façon suivante :
$$(E,\mathscr{B}'')\xrightarrow{\mathrm{id}_E}(E,\mathscr{B}')\xrightarrow{\mathrm{id}_E}(E,\mathscr{B}).$$
Autrement dit, on écrit $\mathrm{id}_E=\mathrm{id}_E\circ\mathrm{id}_E$. Cette factorisation permet d'écrire l'égalité suivante : $\mathrm{Mat}_{\mathscr{B}'',\mathscr{B}}(\mathrm{id}_E)=\mathrm{Mat}_{\mathscr{B}',\mathscr{B}}(\mathrm{id}_E)\times\mathrm{Mat}_{\mathscr{B}'',\mathscr{B}'}(\mathrm{id}_E)$, soit $\mathrm{P}_{\mathscr{B},\mathscr{B}''}=\mathrm{P}_{\mathscr{B},\mathscr{B}'}\times\mathrm{P}_{\mathscr{B}',\mathscr{B}''}$. $\square$

**Exemple 19.** Soit $E=\mathbb{R}^3$ muni de sa base canonique $\mathscr{B}$. Définissons
$$\mathscr{B}_1=\left(\begin{pmatrix}1\\1\\0\end{pmatrix},\begin{pmatrix}0\\-1\\0\end{pmatrix},\begin{pmatrix}3\\2\\-1\end{pmatrix}\right)\quad\text{et}\quad\mathscr{B}_2=\left(\begin{pmatrix}1\\-1\\0\end{pmatrix},\begin{pmatrix}0\\1\\0\end{pmatrix},\begin{pmatrix}0\\0\\-1\end{pmatrix}\right).$$
Quelle est la matrice de passage de $\mathscr{B}_1$ vers $\mathscr{B}_2$ ?
On a d'abord
$$\mathrm{P}_{\mathscr{B},\mathscr{B}_1}=\begin{pmatrix}1&0&3\\1&-1&2\\0&0&-1\end{pmatrix}\quad\text{et}\quad\mathrm{P}_{\mathscr{B},\mathscr{B}_2}=\begin{pmatrix}1&0&0\\-1&1&0\\0&0&-1\end{pmatrix}.$$
La proposition 12 implique que $\mathrm{P}_{\mathscr{B},\mathscr{B}_2}=\mathrm{P}_{\mathscr{B},\mathscr{B}_1}\times\mathrm{P}_{\mathscr{B}_1,\mathscr{B}_2}$. Donc on a $\mathrm{P}_{\mathscr{B}_1,\mathscr{B}_2}=\mathrm{P}^{-1}_{\mathscr{B},\mathscr{B}_1}\times\mathrm{P}_{\mathscr{B},\mathscr{B}_2}$. En appliquant la méthode de Gauss pour calculer $\mathrm{P}^{-1}_{\mathscr{B},\mathscr{B}_1}$, on trouve alors :
$$\mathrm{P}_{\mathscr{B}_1,\mathscr{B}_2}=\begin{pmatrix}1&0&3\\1&-1&2\\0&0&-1\end{pmatrix}^{-1}\times\begin{pmatrix}1&0&0\\-1&1&0\\0&0&-1\end{pmatrix}=\begin{pmatrix}1&0&3\\1&-1&1\\0&0&-1\end{pmatrix}\times\begin{pmatrix}1&0&0\\-1&1&0\\0&0&-1\end{pmatrix}=\begin{pmatrix}1&0&-3\\2&-1&-1\\0&0&1\end{pmatrix}.$$

Nous allons maintenant étudier l'effet d'un changement de bases sur les coordonnées d'un vecteur.
- Soient $\mathscr{B}=(e_1,e_2,\dots,e_n)$ et $\mathscr{B}'=(e'_1,e'_2,\dots,e'_n)$ deux bases d'un même $\mathbb{K}$-espace vectoriel $E$.
- Soit $\mathrm{P}_{\mathscr{B},\mathscr{B}'}$ la matrice de passage de la base $\mathscr{B}$ vers la base $\mathscr{B}'$.
- Pour $x\in E$, il se décompose en $x=\sum_{i=1}^{n}x_ie_i$ dans la base $\mathscr{B}$ et on note $X=\mathrm{Mat}_{\mathscr{B}}(x)=\begin{pmatrix}x_1\\x_2\\\vdots\\x_n\end{pmatrix}_{\mathscr{B}}$.
- Ce même $x\in E$ se décompose en $x=\sum_{i=1}^{n}x'_ie'_i$ dans la base $\mathscr{B}'$ et on note $X'=\mathrm{Mat}_{\mathscr{B}'}(x)=\begin{pmatrix}x'_1\\x'_2\\\vdots\\x'_n\end{pmatrix}_{\mathscr{B}'}$.

**Proposition 13.**
$$\boxed{X=\mathrm{P}_{\mathscr{B},\mathscr{B}'}\times X'}$$
Notez bien l'ordre !

*Démonstration.* $\mathrm{P}_{\mathscr{B},\mathscr{B}'}$ est la matrice de $\mathrm{id}_E:(E,\mathscr{B}')\to(E,\mathscr{B})$. On utilise que $x=\mathrm{id}_E(x)$ et la proposition 10. On a :
$$X=\mathrm{Mat}_{\mathscr{B}}(x)=\mathrm{Mat}_{\mathscr{B}}(\mathrm{id}_E(x))=\mathrm{Mat}_{\mathscr{B}',\mathscr{B}}(\mathrm{id}_E)\times\mathrm{Mat}_{\mathscr{B}'}(x)=\mathrm{P}_{\mathscr{B},\mathscr{B}'}\times X'$$
$\square$

## L6 p. 22
### 4.3. Formule de changement de base

- Soient $E$ et $F$ deux $\mathbb{K}$-espaces vectoriels de dimension finie.
- Soit $f:E\to F$ une application linéaire.
- Soient $\mathscr{B}_E$, $\mathscr{B}'_E$ deux bases de $E$.
- Soient $\mathscr{B}_F$, $\mathscr{B}'_F$ deux bases de $F$.
- Soit $P=\mathrm{P}_{\mathscr{B}_E,\mathscr{B}'_E}$ la matrice de passage de $\mathscr{B}_E$ à $\mathscr{B}'_E$.
- Soit $Q=\mathrm{P}_{\mathscr{B}_F,\mathscr{B}'_F}$ la matrice de passage de $\mathscr{B}_F$ à $\mathscr{B}'_F$.
- Soit $A=\mathrm{Mat}_{\mathscr{B}_E,\mathscr{B}_F}(f)$ la matrice de l'application linéaire $f$ de la base $\mathscr{B}_E$ vers la base $\mathscr{B}_F$.
- Soit $B=\mathrm{Mat}_{\mathscr{B}'_E,\mathscr{B}'_F}(f)$ la matrice de l'application linéaire $f$ de la base $\mathscr{B}'_E$ vers la base $\mathscr{B}'_F$.

**Théorème 6** (Formule de changement de base)**.**
$$\boxed{B=Q^{-1}AP}$$

*Démonstration.* L'application $f:(E,\mathscr{B}'_E)\to(F,\mathscr{B}'_F)$ se factorise de la façon suivante :
$$(E,\mathscr{B}'_E)\xrightarrow{\mathrm{id}_E}(E,\mathscr{B}_E)\xrightarrow{f}(F,\mathscr{B}_F)\xrightarrow{\mathrm{id}_F}(F,\mathscr{B}'_F),$$
c'est-à-dire que $f=\mathrm{id}_F\circ f\circ\mathrm{id}_E$. On a donc l'égalité de matrices suivante :
$$\begin{aligned}B&=\mathrm{Mat}_{\mathscr{B}'_E,\mathscr{B}'_F}(f)\\&=\mathrm{Mat}_{\mathscr{B}_F,\mathscr{B}'_F}(\mathrm{id}_F)\times\mathrm{Mat}_{\mathscr{B}_E,\mathscr{B}_F}(f)\times\mathrm{Mat}_{\mathscr{B}'_E,\mathscr{B}_E}(\mathrm{id}_E)\\&=\mathrm{P}_{\mathscr{B}'_F,\mathscr{B}_F}\times\mathrm{Mat}_{\mathscr{B}_E,\mathscr{B}_F}(f)\times\mathrm{P}_{\mathscr{B}_E,\mathscr{B}'_E}\\&=Q^{-1}AP\end{aligned}$$
$\square$

Dans le cas particulier d'un endomorphisme, nous obtenons une formule plus simple :
- Soit $f:E\to E$ une application linéaire.
- Soient $\mathscr{B}$, $\mathscr{B}'$ deux bases de $E$.
- Soit $P=\mathrm{P}_{\mathscr{B},\mathscr{B}'}$ la matrice de passage de $\mathscr{B}$ à $\mathscr{B}'$.
- Soit $A=\mathrm{Mat}_{\mathscr{B}}(f)$ la matrice de l'application linéaire $f$ dans la base $\mathscr{B}$.
- Soit $B=\mathrm{Mat}_{\mathscr{B}'}(f)$ la matrice de l'application linéaire $f$ dans la base $\mathscr{B}'$.

Le théorème 6 devient alors :

**Corollaire 3.**
$$\boxed{B=P^{-1}AP}$$

**Exemple 20.** Reprenons les deux bases de $\mathbb{R}^3$ de l'exemple 19 :
$$\mathscr{B}_1=\left(\begin{pmatrix}1\\1\\0\end{pmatrix},\begin{pmatrix}0\\-1\\0\end{pmatrix},\begin{pmatrix}3\\2\\-1\end{pmatrix}\right)\quad\text{et}\quad\mathscr{B}_2=\left(\begin{pmatrix}1\\-1\\0\end{pmatrix},\begin{pmatrix}0\\1\\0\end{pmatrix},\begin{pmatrix}0\\0\\-1\end{pmatrix}\right).$$
Soit $f:\mathbb{R}^3\to\mathbb{R}^3$ l'application linéaire dont la matrice dans la base $\mathscr{B}_1$ est :
$$A=\mathrm{Mat}_{\mathscr{B}_1}(f)=\begin{pmatrix}1&0&-6\\-2&2&-7\\0&0&3\end{pmatrix}$$
Que vaut la matrice de $f$ dans la base $\mathscr{B}_2$, $B=\mathrm{Mat}_{\mathscr{B}_2}(f)$ ?

## L6 p. 23
1. Nous avions calculé que la matrice de passage de $\mathscr{B}_1$ vers $\mathscr{B}_2$ était
$$P=\mathrm{P}_{\mathscr{B}_1,\mathscr{B}_2}=\begin{pmatrix}1&0&-3\\2&-1&-1\\0&0&1\end{pmatrix}.$$
2. On calcule aussi $P^{-1}=\begin{pmatrix}1&0&3\\2&-1&5\\0&0&1\end{pmatrix}$.
3. On applique la formule du changement de base du corollaire 3 :
$$B=P^{-1}AP=\begin{pmatrix}1&0&3\\2&-1&5\\0&0&1\end{pmatrix}\times\begin{pmatrix}1&0&-6\\-2&2&-7\\0&0&3\end{pmatrix}\times\begin{pmatrix}1&0&-3\\2&-1&-1\\0&0&1\end{pmatrix}=\begin{pmatrix}1&0&0\\0&2&0\\0&0&3\end{pmatrix}$$
C'est souvent l'intérêt des changements de base, se ramener à une matrice plus simple. Par exemple ici, il est facile de calculer les puissances $B^k$, pour en déduire les $A^k$.

### 4.4. Matrices semblables

Les matrices considérées dans ce paragraphe sont des matrices carrées, éléments de $M_n(\mathbb{K})$.

**Définition 6.** Soient $A$ et $B$ deux matrices de $M_n(\mathbb{K})$. On dit que la matrice $B$ est **semblable** à la matrice $A$ s'il existe une matrice inversible $P\in M_n(\mathbb{K})$ telle que $B=P^{-1}AP$.

C'est un bon exercice de montrer que la relation « être semblable » est une relation d'équivalence dans l'ensemble $M_n(\mathbb{K})$ :

**Proposition 14.**
- La relation est **réflexive** : une matrice $A$ est semblable à elle-même.
- La relation est **symétrique** : si $A$ est semblable à $B$, alors $B$ est semblable à $A$.
- La relation est **transitive** : si $A$ est semblable à $B$, et $B$ est semblable à $C$, alors $A$ est semblable à $C$.

**Vocabulaire :** Compte tenu de ces propriétés, on peut dire indifféremment que la matrice $A$ est semblable à la matrice $B$ ou que les matrices $A$ et $B$ sont semblables.
Le corollaire 3 se reformule ainsi :

**Corollaire 4.** Deux matrices semblables représentent le même endomorphisme, mais exprimé dans des bases différentes.

**Mini-exercices.** Soit $f:\mathbb{R}^2\to\mathbb{R}^2$ définie par $f(x,y)=(2x+y,3x-2y)$, Soit $v=\begin{pmatrix}3\\-4\end{pmatrix}\in\mathbb{R}^2$ avec ses coordonnées dans la base canonique $\mathscr{B}_0$ de $\mathbb{R}^2$. Soit $\mathscr{B}_1=\left(\begin{pmatrix}3\\2\end{pmatrix},\begin{pmatrix}2\\2\end{pmatrix}\right)$ une autre base de $\mathbb{R}^2$.
1. Calculer la matrice de $f$ dans la base canonique.
2. Calculer les coordonnées de $f(v)$ dans la base canonique.
3. Calculer la matrice de passage de $\mathscr{B}_0$ à $\mathscr{B}_1$.
4. En déduire les coordonnées de $v$ dans la base $\mathscr{B}_1$, et de $f(v)$ dans la base $\mathscr{B}_1$.
5. Calculer la matrice de $f$ dans la base $\mathscr{B}_1$.

Même exercice dans $\mathbb{R}^3$ avec $f:\mathbb{R}^3\to\mathbb{R}^3$, $f(x,y,z)=(x-2y,y-2z,z-2x)$, $v=\begin{pmatrix}3\\-2\\1\end{pmatrix}\in\mathbb{R}^3$ et

## L6 p. 24
$\mathscr{B}_1=\left(\begin{pmatrix}0\\1\\2\end{pmatrix},\begin{pmatrix}2\\0\\1\end{pmatrix},\begin{pmatrix}1\\2\\0\end{pmatrix}\right)$.

**Auteurs du chapitre**
- D'après un cours de Sophie Chemla de l'université Pierre et Marie Curie, reprenant des parties d'un cours de H. Ledret et d'une équipe de l'université de Bordeaux animée par J. Queyrut,
- réécrit et complété par Arnaud Bodin. Relu par Vianney Combet.
