# Partie II : ajouts de L6 (seules lignes à rédiger, à insérer dans l'existant)

| R335 | Commutativité et associativité de la somme de sous-espaces ; somme vide égale à {0_E} | remarque | L6:p2 | II.C.1 | AJOUT L6 ; insérer après R120 ; familles indexées par un ensemble fini I, à annoncer |  |
| R336 | Trois droites vectorielles du ℝ-espace vectoriel ℂ : ℝ + iℝ + Vect(1+i) = ℂ | exemple | L6:p3 | II.C.1 | AJOUT L6 ; renvoi après R118 ; corrigé |  |
| R337 | M_{n,p}(𝕂) est la somme des sous-espaces F_j des matrices nulles hors de la j-ème colonne | exemple | L6:p3 | II.C.1 | AJOUT L6 ; renvoi après le précédent ; corrigé |  |
| R338 | La somme est le plus petit sous-espace vectoriel contenant les F_i : preuve complète (image de Φ : (u_i) ↦ ∑u_i, puis minimalité) | preuve | L6:p3 | II.C.1 | AJOUT L6 ; énoncés R118 et R120 déjà dans le cours ; Annexe A, « Deuxième preuve » de R118 ; la fin démontre R120 (ajouter \renvoipreuve sous R120 vers ce bloc) |  |
| R339 | Vect(a_1,…,a_p) = Vect(a_1) + … + Vect(a_p) | exemple | L6:p3 | II.C.1 | AJOUT L6 ; renvoi après R120 ; corrigé ; vecteurs a_j gardés |  |
| R340 | Une « sous-somme » d'une somme directe est directe | remarque | L6:p4 | II.C.2 | AJOUT L6 ; insérer après R122 ; conséquence, pas une caractérisation : sans mention |  |
| R341 | Somme directe ⟺ Φ : ∏F_i → ∑F_i, (u_i) ↦ ∑u_i injective ⟺ Φ isomorphisme | remarque | L6:p4 | II.C.2 | AJOUT L6 ; insérer après la ligne précédente ; HP PT/PTSI (autre caractérisation d'une somme directe) |  |
| R342 | Caractérisation d'une somme directe par le vecteur nul : preuve par le noyau de Φ | preuve | L6:p4 | II.C.2 | AJOUT L6 ; énoncé R122 déjà dans le cours ; Annexe A, « Troisième preuve » de R122 |  |
| R343 | Base (e_1,…,e_n) de E : E = Vect(e_1) ⊕ … ⊕ Vect(e_n) | exemple | L6:p5 | II.C.3 | AJOUT L6 ; renvoi après R132 ; corrigé |  |
| R344 | Vecteurs non nuls pris un par sous-espace d'une somme directe : famille libre, preuve | preuve | L6:p5 | II.C.2 | AJOUT L6 ; énoncé R124 déjà dans le cours, sans preuve ; Annexe A + \principe et \renvoipreuve sous R124 |  |
| R345 | Associativité de la somme directe : I = I_1 ∪ I_2 disjoints | propriété | L6:p5,27 | II.C.2 | AJOUT L6 ; insérer après R125-R130 (fin de II.C.2) ; énoncé + preuve p27 (Annexe A) ; HP PT/PTSI (autre caractérisation d'une somme directe) |  |
| R346 | Extension de l'associativité à I = I_1 ∪ … ∪ I_r, union disjointe, par récurrence | remarque | L6:p5 | II.C.2 | AJOUT L6 ; insérer après la ligne précédente ; HP PT/PTSI (autre caractérisation d'une somme directe) |  |
| R347 | Si E = ⊕ F_i, alors F_i et ⊕_{j≠i} F_j sont supplémentaires, pour tout i | propriété | L6:p6 | II.C.3 | AJOUT L6 ; insérer après R133 ; conséquence de l'associativité, sens direct : sans mention |  |
| R348 | Base de E partagée en r paquets disjoints : E est somme directe des Vect des paquets | propriété | L6:p7,28 | II.C.4 | AJOUT L6 ; insérer après R137 ; énoncé + preuve p28 (Annexe A) ; plus général que R137 (E de dimension quelconque), non fusionné ; HP PT/PTSI (autre caractérisation d'une somme directe) |  |
| R349 | La concaténation de bases des F_i est une base de E : preuve (générateur, puis liberté) | preuve | L6:p7,28-29 | II.C.4 | AJOUT L6 ; énoncé R136 déjà dans le cours ; Annexe A, « Deuxième preuve » de R136 |  |
| R350 | dim(∑F_i) ≤ ∑dim F_i, avec égalité si et seulement si la somme est directe | propriété | L6:p7 | II.C.4 | AJOUT L6 ; insérer après R142 ; énoncé + preuve (Annexe A) ; pas de contradiction avec R142 (là, ∑dim F_i est comparée à dim E, ici à dim(∑F_i)) ; HP PT/PTSI pour le seul cas d'égalité ; la preuve vaut aussi « Deuxième preuve » de R141 (renvoi) |  |

# Passages sources

## L6 p. 2
[FIGURE p.2 : pastille décorative portant le numéro de chapitre « 2 »]
Dans ce chapitre, $E$ est un espace vectoriel sur un sous-corps $\mathbb K$ de $\mathbb C$ (on se limite en pratique au cas où $\mathbb K$ est égal à $\mathbb R$ ou $\mathbb C$).

## I Somme finie de sous-espaces vectoriels
Nous généralisons ici les notions vues en première année de somme et de somme directe de deux sous-espaces vectoriels.

### 1 Somme de $p$ sous-espaces vectoriels
**Définition 1.** Soit $(E_i)_{i\in I}$ une famille finie de sous-espaces vectoriels de $E$. On appelle **somme** de ces sous-espaces vectoriels, et l'on note $\sum_{i\in I}E_i$, l'ensemble :
$$\Big\{\sum_{i\in I}x_i \;\Big|\; (x_i)_{i\in I}\in\prod_{i\in I}E_i\Big\}.$$

**Remarques**
- *Commutativité.* Par commutativité de l'addition dans $E$, une somme de sous-espaces vectoriels ne dépend pas de l'ordre de sommation.
- *Associativité.* On vérifie sans difficulté que $\big(\sum_{i\in I}E_i\big)+\big(\sum_{i\in J}E_i\big)=\sum_{i\in I\cup J}E_i$ et, plus généralement, $\sum_{k=1}^p\big(\sum_{i\in I_k}E_i\big)=\sum_{i\in I_1\cup\dots\cup I_p}E_i$.
- Une somme vide d'éléments de $E$ valant par définition le vecteur nul, on a toujours $\sum_{i\in\varnothing}E_i=\{0\}$.
- Si la famille de sous-espaces considérée est de la forme $(E_1,\dots,E_p)$, ce qui revient à prendre $I=[\![1,p]\!]$ dans la définition précédente, alors la somme se note $\sum_{k=1}^pE_k$ ou $E_1+\dots+E_p$, et l'on a :
$$\sum_{k=1}^pE_k=\{x_1+\dots+x_p\mid (x_1,\dots,x_p)\in E_1\times\dots\times E_p\}.$$
Dans le cas $p=2$, on retrouve la notion de somme de deux sous-espaces vectoriels vue en première année.

## L6 p. 3
**Ex. 1.** Dans le $\mathbb R$-espace vectoriel $\mathbb C$, les trois droites vectorielles : $E_1=\mathbb R$, $E_2=i\mathbb R$ et $E_3=\mathrm{Vect}(1+i)$ sont telles que $E_1+E_2+E_3=\mathbb C$ puisque $\mathbb C=E_1+E_2\subset E_1+E_2+E_3$.

**Ex. 2.** Dans $\mathcal M_{n,p}(\mathbb K)$, notons $E_j$ le sous-espace vectoriel constitué des matrices dont les colonnes sont toutes nulles, sauf éventuellement la $j$-ème. Prouvons que $\sum_{j=1}^pE_j=\mathcal M_{n,p}(\mathbb K)$.
Soit $A\in\mathcal M_{n,p}(\mathbb K)$. Notons $(C_1,\dots,C_p)$ la famille des colonnes de $A$, et pour $j\in[\![1,p]\!]$, notons $A_j$ la matrice dont la famille des colonnes est $(0,\dots,0,C_j,0,\dots,0)$ ($C_j$ à la $j$-ème place). Alors on a :
$$A=\sum_{j=1}^pA_j\quad\text{et}\quad\forall j\in[\![1,p]\!]\;\;A_j\in E_j.$$
D'où $\sum_{j=1}^pE_j=\mathcal M_{n,p}(\mathbb K)$.

**Proposition 1.** Soit $(E_i)_{i\in I}$ une famille finie de sous-espaces vectoriels de $E$. Leur somme est le plus petit sous-espace vectoriel de $E$ contenant tous les $E_i$.

**Démonstration.**
- Pour justifier que $\sum_{i\in I}E_i$ est un sous-espace vectoriel, remarquons qu'il s'agit de l'image de l'application suivante, dont la linéarité est immédiate : $\Phi:\prod_{i\in I}E_i\to E,\;(x_i)_{i\in I}\mapsto\sum_{i\in I}x_i$.
- Le sous-espace vectoriel $\sum_{i\in I}E_i$ contient chacun des $E_i$ puisque si l'on fixe $i_0\in I$, alors tout vecteur $x\in E_{i_0}$ s'écrit $x=\sum_{i\in I}x_i$ avec $x_{i_0}=x$ et $\forall i\in I\setminus\{i_0\}\;x_i=0$.
- De plus, si $H$ est sous-espace vectoriel de $E$ contenant chacun des $E_i$, alors pour toute famille $(x_i)_{i\in I}\in\prod_{i\in I}E_i$, on a : $\forall i\in I\;x_i\in H$ donc $\sum_{i\in I}x_i\in H$. Par conséquent, $H$ contient $\sum_{i\in I}E_i$. $\square$

**Ex. 3.** Soit $a_1,\dots,a_p$ des vecteurs de $E$. Alors on a l'égalité suivante :
$$\mathrm{Vect}(a_1,\dots,a_p)=\mathrm{Vect}(a_1)+\dots+\mathrm{Vect}(a_p).$$
En effet, étant donné un vecteur $x\in E$, un sous-espace vectoriel contient $x$ si, et seulement s'il contient $\mathrm{Vect}(x)$. Par conséquent, le plus petit sous-espace vectoriel contenant tous les $a_i$, c'est-à-dire $\mathrm{Vect}(a_1,\dots,a_p)$, est aussi le plus petit sous-espace vectoriel contenant tous les $\mathrm{Vect}(a_i)$, c'est-à-dire $\mathrm{Vect}(a_1)+\dots+\mathrm{Vect}(a_p)$.

## L6 p. 4
### 2 Somme directe de sous-espaces vectoriels
**Définition 2.** Soit $(E_i)_{i\in I}$ une famille finie de sous-espaces vectoriels de $E$. On dit que les $E_i$ sont **en somme directe** si, pour tout $x\in\sum_{i\in I}E_i$, la décomposition $x=\sum_{i\in I}x_i$, avec $(x_i)_{i\in I}\in\prod_{i\in I}E_i$, est unique.

**Terminologie.** On dit aussi que la somme $\sum_{i\in I}E_i$ est **directe**.

**Notation.** Lorsque la somme $\sum_{i\in I}E_i$ est directe, on la note $\bigoplus_{i\in I}E_i$. Dans le cas d'une famille de la forme $(E_1,\dots,E_p)$, on note $\bigoplus_{i=1}^pE_i$ ou $E_1\oplus\dots\oplus E_p$.

**Remarques**
- Dans le cas d'une famille de deux sous-espaces vectoriels, on retrouve la définition vue en première année.
- Si $J\subset I$ et si la somme $\sum_{i\in I}E_i$ est directe, alors la somme $\sum_{i\in J}E_i$ l'est aussi. En d'autres termes, une « sous-somme » d'une somme directe est directe.
- La somme $\sum_{i\in I}E_i$ est directe si, et seulement si, l'application $\Phi:\prod_{i\in I}E_i\to\sum_{i\in I}E_i,\;(x_i)_{i\in I}\mapsto\sum_{i\in I}x_i$ est injective. Comme elle est linéaire et surjective, cela revient à dire que c'est un isomorphisme.

En pratique, on utilise la caractérisation suivante pour prouver qu'une somme est directe.

**Proposition 2.** Une somme $\sum_{i\in I}E_i$ est directe si, et seulement si :
$$\forall(x_i)_{i\in I}\in\prod_{i\in I}E_i\quad\sum_{i\in I}x_i=0\implies\forall i\in I\;\;x_i=0.$$
(Renvoi : Exo 2.1.)

**Démonstration.** Reprenons l'application linéaire $\Phi$ de la remarque précédente. La somme $\sum_{i\in I}E_i$ est directe si, et seulement si, $\Phi$ est injective, ce qui revient à dire que son noyau est réduit à $\{0\}$. $\square$

## L6 p. 5
**Ex. 4.** Si $E$ est de dimension finie, et si $(e_1,\dots,e_n)$ en est une base, alors $\bigoplus_{k=1}^n\mathrm{Vect}(e_k)=E$.
- En effet, on a $\sum_{k=1}^n\mathrm{Vect}(e_k)=E$ car pour $x\in E$, il existe $(\lambda_k)_{1\le k\le n}\in\mathbb K^n$ tel que : $x=\sum_{k=1}^n\underbrace{\lambda_ke_k}_{\in\mathrm{Vect}(e_k)}$.
- De plus, si $(x_k)_{1\le k\le n}\in\prod_{k=1}^n\mathrm{Vect}(e_k)$ est tel que $\sum_{k=1}^nx_k=0$, alors en écrivant chaque $x_k$ sous la forme $\lambda_ke_k$ avec $\lambda_k\in\mathbb K$, la relation précédente donne, par liberté de la famille $(e_1,\dots,e_n)$, la nullité de tous les $\lambda_k$, puis de tous les $x_k$. Donc la somme est directe.

**Ex. 5.** Si une somme $\sum_{i\in I}E_i$ est directe et si, pour tout $i\in I$, on se donne un vecteur *non nul* $x_i\in E_i$, alors la famille $(x_i)_{i\in I}$ est libre. En effet, si $(\lambda_i)_{i\in I}$ est une famille de scalaires vérifiant : $\sum_{i\in I}\lambda_ix_i=0$, alors en remarquant que $\forall i\in I\;\lambda_ix_i\in E_i$, le caractère direct de la somme assure que, pour tout $i\in I$, on a $\lambda_ix_i=0$, puis, le vecteur $x_i$ étant non nul, $\lambda_i=0$.

**Attention.** Comme le montre l'exemple suivant, des sous-espaces vectoriels peuvent être en somme directe deux à deux sans que leur somme soit directe.

**Ex. 6.** Dans $\mathbb R^2$, notons $e_1=(1,0)$, $e_2=(0,1)$ et $u=(1,1)$. Alors les trois droites vectorielles : $D_1=\mathrm{Vect}(e_1)$ ; $D_2=\mathrm{Vect}(e_2)$ et $D_3=\mathrm{Vect}(u)$ vérifient $D_1\cap D_2=D_1\cap D_3=D_2\cap D_3=\{0\}$, mais ne sont pas en somme directe car, par exemple, on a $e_1+e_2+(-u)=0$ (avec $e_1\in D_1$, $e_2\in D_2$, $-u\in D_3$).

**Proposition 3 (Associativité de la somme directe).** Supposons que $I$ s'écrive comme une union disjointe $I=I_1\cup I_2$. La somme $\sum_{i\in I}E_i$ est directe si, et seulement si :
- les sommes $\sum_{i\in I_1}E_i$ et $\sum_{i\in I_2}E_i$ sont directes ;
- les sous-espaces vectoriels $\bigoplus_{i\in I_1}E_i$ et $\bigoplus_{i\in I_2}E_i$ sont en somme directe ;

et l'on a alors : $\big(\bigoplus_{i\in I_1}E_i\big)\oplus\big(\bigoplus_{i\in I_2}E_i\big)=\bigoplus_{i\in I}E_i.$
(Démonstration page 69.)

**Remarque.** Par récurrence, le résultat précédent s'étend au cas où $I$ s'écrit comme une union disjointe $I=I_1\cup\dots\cup I_p$.

## L6 p. 6
### 3 Décomposition d'un espace en somme directe
Lorsque l'on dispose d'une famille $(E_i)_{i\in I}$ de sous-espaces vectoriels telle que $E=\bigoplus_{i\in I}E_i$, on parle de **décomposition de $E$ en somme directe** ou plus simplement **décomposition de $E$**.

#### Projecteurs associés à une décomposition
D'après la proposition 3 de la page précédente, si $E=\bigoplus_{i\in I}E_i$, alors, pour tout $i\in I$, les sous-espaces vectoriels $E_i$ et $\bigoplus_{j\in I\setminus\{i\}}E_j$ sont supplémentaires.

**Définition 3.** Supposons que $E$ se décompose $E=\bigoplus_{i\in I}E_i$. On appelle **famille des projecteurs associés à la décomposition** $E=\bigoplus_{i\in I}E_i$ la famille $(p_i)_{i\in I}$ où, pour tout $i\in I$, $p_i$ est la projection sur $E_i$ parallèlement à $\bigoplus_{j\in I\setminus\{i\}}E_j$.

**Proposition 4.** La famille des projecteurs associés à une décomposition $E=\bigoplus_{i\in I}E_i$ vérifie :
$$\sum_{i\in I}p_i=\mathrm{Id}_E\quad\text{et}\quad\forall(i,j)\in I^2\;\;i\ne j\implies p_i\circ p_j=0.$$

**Démonstration.** Soit $x\in E$. Il existe $(x_i)_{i\in I}\in\prod_{i\in I}E_i$ tel que $x=\sum_{i\in I}x_i$.
- Par définition, pour tout $i\in I$, on a $p_i(x)=x_i$. On a donc $x=\sum_{i\in I}p_i(x)$, ce qui prouve que $\sum_{i\in I}p_i=\mathrm{Id}_E$.
- Soit $(i,j)\in I^2$ tel que $i\ne j$. Par définition de $p_i$ et $p_j$, on a $\mathrm{Im}\,p_j=E_j$ et $\mathrm{Ker}\,p_i=\bigoplus_{k\in I\setminus\{i\}}E_k$, donc $\mathrm{Im}\,p_j\subset\mathrm{Ker}\,p_i$, autrement dit $p_i\circ p_j=0$. $\square$

#### Caractérisation d'une application linéaire par ses restrictions
Dans l'énoncé suivant, $F$ désigne un $\mathbb K$-espace vectoriel.

**Proposition 5.** Supposons que $E$ se décompose en $E=\bigoplus_{i\in I}E_i$ et que, pour tout $i\in I$, on dispose d'une application linéaire $u_i\in\mathcal L(E_i,F)$. Alors il existe une unique application linéaire $u\in\mathcal L(E,F)$ telle que : $\forall i\in I\;\;u_{|E_i}=u_i.$ (Démonstration page 69.)

**Démonstration.** Par analyse-synthèse, on obtient $u=\sum_{i\in I}u_i\circ p_i$, où les $p_i$ sont les projecteurs associés à la décomposition $E=\bigoplus_{i\in I}E_i$. $\square$

## L6 p. 7
### 4 Cas de la dimension finie
**Proposition 6.** Soit $\mathcal B=(e_i)_{i\in I}$ une base de $E$ et $(I_1,\dots,I_p)$ un recouvrement disjoint de $I$. Si, pour tout $k\in[\![1,p]\!]$, on pose $E_k=\mathrm{Vect}(e_i)_{i\in I_k}$, alors on a $E=\bigoplus_{k=1}^pE_k$. (Démonstration page 70.)

**Proposition 7 (Base adaptée à une décomposition).** Supposons $E$ de dimension finie. Supposons de plus que l'on a : $E=\bigoplus_{i=1}^pE_i.$ Si, pour tout $i\in[\![1,p]\!]$, on considère une base $\mathcal B_i$ de $E_i$, alors la famille constituée, dans l'ordre, des vecteurs de $\mathcal B_1,\dots,\mathcal B_p$, est une base de $E$. Une telle base est dite **adaptée à la décomposition** $E=\bigoplus_{i=1}^pE_i$. (Démonstration page 70.)

**Terminologie.** On dit aussi qu'une base de $E$ adaptée à la décomposition $E=\bigoplus_{i=1}^pE_i$ est obtenue « par concaténation » des bases $\mathcal B_1,\dots,\mathcal B_p$.

**Proposition 8.** Si les sous-espaces vectoriels $E_i$ sont de dimension finie, alors on a :
$$\dim\Big(\sum_{i\in I}E_i\Big)\le\sum_{i\in I}\dim E_i$$
avec égalité si, et seulement si, la somme $\sum_{i\in I}E_i$ est directe.

**Démonstration.** Considérons l'application linéaire surjective $\Phi:\prod_{i\in I}E_i\to\sum_{i\in I}E_i,\;(x_i)_{i\in I}\mapsto\sum_{i\in I}x_i$.
Le théorème du rang donne $\dim\prod_{i\in I}E_i=\dim\mathrm{Im}\,\Phi+\dim\mathrm{Ker}\,\Phi$. Par la relation $\dim\prod_{i\in I}E_i=\sum_{i\in I}\dim E_i$ et par surjectivité de $\Phi$, on obtient :
$$\sum_{i\in I}\dim E_i=\dim\Big(\sum_{i\in I}E_i\Big)+\dim\mathrm{Ker}\,\Phi.$$
Cela prouve l'inégalité souhaitée, avec égalité si, et seulement si, $\Phi$ est injective, c'est-à-dire si, et seulement si, la somme $\sum_{i\in I}E_i$ est directe. $\square$

**Remarque.** En particulier, si $E$ est de dimension finie et si l'on dispose d'une décomposition $E=\bigoplus_{i\in I}E_i$, alors on a $\dim E=\sum_{i\in I}\dim E_i$. (Renvoi : Exo 2.2.)

## L6 p. 27
## Démonstrations
**Proposition 3.** Notons $F=\sum_{i\in I_1}E_i$ et $G=\sum_{i\in I_2}E_i$.
- Supposons la somme $\sum_{i\in I}E_i$ directe.
  - Comme il a déjà été remarqué, une « sous-somme » d'une somme directe est directe. Ici, les deux sommes $\sum_{i\in I_1}E_i$ et $\sum_{i\in I_2}E_i$ sont donc directes.
  - Prouvons maintenant que $F$ et $G$ sont en somme directe. Soit $x\in F\cap G$. Montrons que $x=0$. Par définition de $x$, il existe $(x_i)_{i\in I}\in\prod_{i\in I}E_i$ tel que : $x=\sum_{i\in I_1}x_i$ et $x=\sum_{i\in I_2}x_i$, ce qui donne $0=x-x=\sum_{i\in I_1}x_i+\sum_{i\in I_2}(-x_i)$. La somme $\sum_{i\in I}E_i$ est directe, et $I$ étant la réunion disjointe de $I_1$ et $I_2$, on en déduit : $\forall i\in I_1\;x_i=0$ et $\forall i\in I_2\;-x_i=0$. Ainsi on a $\forall i\in I\;x_i=0$, donc $x=0$, ce qui prouve le résultat.
- Réciproquement, supposons que les sommes $\sum_{i\in I_1}E_i$, $\sum_{i\in I_2}E_i$ et $F+G$ soient directes. Soit $(x_i)_{i\in I}\in\prod_{i\in I}E_i$ tel que $\sum_{i\in I}x_i=0$. On a alors : $\underbrace{\sum_{i\in I_1}x_i}_{\in F}+\underbrace{\sum_{i\in I_2}x_i}_{\in G}=0.$ Comme $F$ et $G$ sont en somme directe, on en déduit que $\sum_{i\in I_1}x_i=\sum_{i\in I_2}x_i=0$. Puis, les sommes $\sum_{i\in I_1}E_i$ et $\sum_{i\in I_2}E_i$ étant directes, on obtient $\forall i\in I\;x_i=0$, d'où le résultat.

**Proposition 5.** Procédons par analyse-synthèse. Soit $(p_i)_{i\in I}$ la famille des projecteurs associés à la décomposition $E=\bigoplus_{i\in I}E_i$. Rappelons qu'on a $\sum_{i\in I}p_i=\mathrm{Id}_E$ et $i\ne j\Rightarrow p_i\circ p_j=0$.
**Analyse.** Si une telle application linéaire existe, alors, pour tout $x\in E$, on a :
$$u(x)=u\Big(\sum_{i\in I}p_i(x)\Big)=\sum_{i\in I}u\big(\underbrace{p_i(x)}_{\in E_i}\big)=\sum_{i\in I}u_i(p_i(x)).$$
On a donc $u=\sum_{i\in I}u_i\circ p_i$, ce qui fournit l'unicité.
**Remarque.** L'écriture $u_i\circ p_i$ est abusive car $p_i$ a pour espace d'arrivée $E$ alors que l'espace de départ de $u_i$ est $E_i$. En toute rigueur (ce que nous ne ferons pas), il faudrait écrire $u_i\circ\tilde p_i$ avec $\tilde p_i:E\to E_i,\;x\mapsto p_i(x)$.

## L6 p. 28
**Synthèse.** Réciproquement, vérifions que l'application $u=\sum_{i=1}^pu_i\circ p_i$ convient.
- L'application $u$ est linéaire, comme somme de composées d'applications linéaires.
- Fixons $i\in I$ et considérons $x\in E_i$. Alors on a $x=p_i(x)$, puis :
$$\begin{aligned}u(x)=(u\circ p_i)(x)&=\sum_{k\in I}(u_k\circ p_k\circ p_i)(x)\\&=(u_i\circ p_i^2)(x)&&(k\ne i\Rightarrow p_k\circ p_i=0)\\&=u_i(x),&&(p_i(x)=x\text{ car }x\in E_i)\end{aligned}$$
ce qui prouve que $u_{|E_i}=u_i$.

**Proposition 6.**
- Soit $x\in E$. Le vecteur $x$ est combinaison linéaire des éléments de la base $\mathcal B$. On peut donc trouver des scalaires $(\alpha_i)_{i\in I}$ tels que $x=\sum_{i\in I}\alpha_ie_i$. Puisque $(I_1,\dots,I_p)$ forme un recouvrement disjoint de $I$, on peut écrire : $x=\sum_{k=1}^p\underbrace{\sum_{i\in I_k}\alpha_ie_i}_{\in E_k},$ ce qui prouve que $x$ appartient à $\sum_{k=1}^pE_k$. On a donc $\sum_{k=1}^pE_k=E$.
- Montrons que la somme est directe. Soit $(x_1,\dots,x_p)\in E_1\times\dots\times E_p$ tel que $\sum_{k=1}^px_k=0$. Pour tout $k\in[\![1,p]\!]$, on a $x_k\in E_k$, donc, par définition de $E_k$, il existe des scalaires $(\alpha_i)_{i\in I_k}$ tels que $x_k=\sum_{i\in I_k}\alpha_ie_i$. La relation $\sum_{k=1}^px_k=0$ s'écrit alors : $\sum_{k=1}^p\Big(\sum_{i\in I_k}\alpha_ie_i\Big)=0,$ c'est-à-dire, puisque $(I_1,\dots,I_p)$ forme un recouvrement disjoint de $I$ : $\sum_{i\in I}\alpha_ie_i=0$. Par liberté de la famille $(e_i)_{i\in I}$, on en déduit que tous les coefficients $\alpha_i$ sont nuls, et ainsi que tous les $x_k$ sont nuls. D'où le caractère direct de la somme $E_1+\dots+E_p$.

**Proposition 7.** Considérons, pour tout $i\in[\![1,p]\!]$, une base $\mathcal B_i=(e_1^i,\dots,e_{d_i}^i)$ de $E_i$ et montrons que la famille $\mathcal B=(e_1^1,\dots,e_{d_1}^1,\dots\dots,e_1^p,\dots,e_{d_p}^p)$ est une base de $E$.
**Caractère générateur.** Pour tout $i\in[\![1,p]\!]$, la famille $\mathcal B_i$ étant une sous-famille de $\mathcal B$, on a $\mathrm{Vect}(\mathcal B_i)\subset\mathrm{Vect}(\mathcal B)$, autrement dit $E_i\subset\mathrm{Vect}(\mathcal B)$. Par conséquent, on a : $\bigoplus_{i=1}^pE_i\subset\mathrm{Vect}(\mathcal B)$ *i.e.* $E\subset\mathrm{Vect}(\mathcal B)$ (et donc il y a égalité).

## L6 p. 29
**Liberté.** Soit $(\alpha_1^{(1)},\dots,\alpha_{d_1}^{(1)},\dots\dots,\alpha_1^{(p)},\dots,\alpha_{d_p}^{(p)})\in\mathbb K^{d_1+\dots+d_p}$ une famille de scalaires telle que $\sum_{i=1}^p\sum_{j=1}^{d_i}\alpha_j^{(i)}e_j^i=0$. Pour tout $i\in[\![1,p]\!]$, posons $x_i=\sum_{j=1}^{d_i}\alpha_j^{(i)}e_j^i$. On a alors $\sum_{i=1}^p\underbrace{x_i}_{\in E_i}=0$. La somme $\bigoplus_{i=1}^pE_i$ étant directe, on en déduit que, pour tout $i\in[\![1,p]\!]$, on a $x_i=0$, autrement dit $\sum_{j=1}^{d_i}\alpha_j^{(i)}e_j^i=0$. Par liberté des familles $\mathcal B_1,\dots,\mathcal B_p$, on en déduit la nullité de tous les scalaires de la famille $(\alpha_j^{(i)})_{\substack{1\le i\le p\\1\le j\le d_i}}$. D'où la liberté de la famille $\mathcal B$.

**Proposition 9.** *Rappel : si $M$ est une matrice, nous notons $[M]_{i,j}$ son coefficient d'indice $(i,j)$.* Pour $(i,k,j)\in[\![1,n]\!]\times[\![1,p]\!]\times[\![1,q]\!]$, notons :
- $r_i$ le nombre de lignes des blocs de type $A_{i,*}$ ;
- $s_k$ le nombre de colonnes des blocs de type $A_{*,k}$ (qui est aussi le nombre de lignes des blocs de type $B_{k,*}$, car les blocs sont de tailles compatibles pour le produit) ;
- $t_j$ le nombre de colonnes des blocs de type $B_{*,j}$.

Écrivons la matrice $AB$ par blocs : $AB=\begin{pmatrix}C_{1,1}&\cdots&C_{1,q}\\\vdots&&\vdots\\C_{n,1}&\cdots&C_{n,q}\end{pmatrix}$ avec $\forall(i,j)\in[\![1,n]\!]\times[\![1,q]\!]\;\;C_{i,j}\in\mathcal M_{r_i,t_j}(\mathbb K)$.
Fixons alors $(i,j)\in[\![1,n]\!]\times[\![1,q]\!]$ et vérifions que $C_{i,j}=\sum_{k=1}^pA_{i,k}B_{k,j}$. Pour cela, fixons $(a,b)\in[\![1,r_i]\!]\times[\![1,t_j]\!]$ et montrons que : $[C_{i,j}]_{a,b}=\Big[\sum_{k=1}^pA_{i,k}B_{k,j}\Big]_{a,b}.$
Notons $\alpha=\sum_{h=1}^{i-1}r_h$, $\gamma=\sum_{h=1}^{j-1}t_h$ et, pour $k\in[\![1,p+1]\!]$, $\beta_k=\sum_{h=1}^{k-1}s_h$. Remarquons que $\beta_{p+1}$ désigne le nombre commun de colonnes de $A$ et de lignes de $B$. On a d'une part :
$$[C_{i,j}]_{a,b}=[AB]_{\alpha+a,\gamma+b}=\sum_{m=1}^{\beta_{p+1}}[A]_{\alpha+a,m}[B]_{m,\gamma+b}$$
et d'autre part :
$$\Big[\sum_{k=1}^pA_{i,k}B_{k,j}\Big]_{a,b}=\sum_{k=1}^p[A_{i,k}B_{k,j}]_{a,b}=\sum_{k=1}^p\sum_{m=1}^{s_k}[A_{i,k}]_{a,m}[B_{k,j}]_{m,b}=\sum_{k=1}^p\sum_{m=1}^{s_k}[A]_{\alpha+a,\beta_k+m}[B]_{\beta_k+m,\gamma+b}.$$
Puisque les ensembles $([\![\beta_k+1,\beta_k+s_k]\!])_{k\in[\![1,p]\!]}$ forment un recouvrement disjoints de $[\![1,\beta_{p+1}]\!]$, on obtient finalement :
$$\Big[\sum_{k=1}^pA_{i,k}B_{k,j}\Big]_{a,b}=\sum_{m=1}^{\beta_{p+1}}[A]_{\alpha+a,m}[B]_{m,\gamma+b}=[C_{i,j}]_{a,b},$$
ce qui donne le résultat souhaité.
