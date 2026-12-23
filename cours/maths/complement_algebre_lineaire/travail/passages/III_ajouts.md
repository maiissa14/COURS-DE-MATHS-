# Partie III : ajouts de L6 (seules lignes à rédiger, à insérer dans l'existant)

| R351 | Famille des projecteurs (p_i) associés à une décomposition E = ⊕ F_i | définition | L6:p6 | III.C.4 | AJOUT L6 ; nouveau point III.C.4, à la fin de III.C ; annoncer F_1,…,F_m et p_i |  |
| R352 | ∑p_i = id_E et p_i ∘ p_j = 0 pour i ≠ j | propriété | L6:p6 | III.C.4 | AJOUT L6 ; après la définition ; énoncé + preuve (Annexe A) |  |
| R353 | Existence et unicité d'une application linéaire de restrictions imposées f_i ∈ L(F_i, G) sur E = ⊕ F_i | théorème | L6:p6,27-28 | III.C.4 | AJOUT L6 ; après la ligne précédente ; énoncé + preuve p27-28 (Annexe A), formule f = ∑ f_i ∘ p_i ; généralise R146 (unicité, deux sous-espaces), non fusionné ; ERREUR E41 |  |
| R354 | L'écriture f_i ∘ p_i est abusive (espace d'arrivée de p_i) | remarque | L6:p27 | III.C.4 | AJOUT L6 ; après la ligne précédente |  |

# Passages sources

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
