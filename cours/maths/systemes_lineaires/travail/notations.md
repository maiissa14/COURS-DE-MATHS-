# Notations : Systèmes linéaires

Une lettre par rôle et par contexte. Contextes : « global » (tout le chapitre), « matrices » (I.C, I.D.2, III.B), « pivot » (II.C, II.D), « deux équations » (III.B), « paramètres » (IV.A), « géométrie » (IV.B, IV.C). Les changements locaux sont annoncés dans le cours et listés sous le tableau.

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps de base (ℝ ou ℂ) | $\mathbb{K}$ | « nombres réels » (L3) |
| global | système linéaire étudié | $(S)$ | $(\mathcal{S})$ (L1) |
| global | système homogène associé | $(S_0)$ | $(\mathcal{S}_0)$ (L1), $(S_o)$ (L2) |
| global | ensemble des solutions du système | $\mathcal{S}$ | $S$ (L1) |
| global | ensemble des solutions du système homogène associé | $\mathcal{S}_0$ | $S_0$ (L1), $\mathcal{S}_o$ (L2) |
| global | nombre d'équations | $n$ | |
| global | nombre d'inconnues | $p$ | |
| global | indice de ligne (équation) | $i$ | |
| global | indice de colonne (inconnue) | $j$ | |
| global | coefficient de la ligne i et de la colonne j | $a_{i,j}$ | $a_{ij}$ (L3) |
| global | second membre de la ligne i | $b_i$ | |
| global | inconnues, puis p-uplet solution | $(x_1,\dots,x_p)$ | $(s_1,\dots,s_p)$ (L3) |
| global | ligne (équation) numéro i | $L_i$ | $(L_i)$ (L2) |
| global | scalaire d'une opération ou d'un multiple | $\lambda$ | $\lambda_i$, $\lambda_j$ (L2), $\mu$ (L1, dilatation) |
| global | système obtenu par une opération élémentaire | $(S')$ | $(\widetilde{\mathcal{S}})$ (L1:p28) |
| matrices | matrice du système | $A$ | |
| matrices | colonne des inconnues | $X$ | |
| matrices | colonne du second membre | $B$ | $Y$ (L3) |
| matrices | colonnes de la matrice du système | $C_1,\dots,C_p$ | |
| matrices | solution particulière | $X_0$ | $X_1$ (L1), $x^\circ$ (L2) |
| matrices | élément de l'ensemble des solutions du système homogène | $H$ | |
| pivot | rang du système échelonné | $r$ | |
| pivot | système échelonné équivalent | $(E)$ | $(S)$ (L2, méthode 5.4) |
| pivot | système vu à p−1 inconnues (colonne de la première inconnue nulle) | $(\widetilde{S})$ | $(\widetilde{\mathcal{S}})$ (L1:p13) |
| pivot | système restant après élimination de la première inconnue | $(\hat{S})$ | $(\hat{\mathcal{S}})$ (L1) |
| pivot | équation contenant le pivot | $(\mathcal{E})$ | |
| pivot | ligne du pivot choisi | $i_0$ | |
| pivot | coefficients après l'étape k (pivot total) | $a^{(k)}_{i,j},\ b^{(k)}_i$ | |
| pivot | sous-système à l'étape k (pivot total) | $(S^{(k)})$ | |
| pivot | coefficients après échange de lignes | $\tilde a_{i,j},\ \tilde b_i$ | |
| pivot | coefficients après élimination | $\hat a_{i,j},\ \hat b_i$ | |
| deux équations | coefficients du système 2×2 | $a,b,c,d$ | |
| deux équations | second membre du système 2×2 | $e,f$ | |
| deux équations | paramètre réel des exemples | $t$ | |
| paramètres | paramètres du second membre (exemple de L2) | $a,b,c$ | |
| paramètres | paramètre du premier membre | $m$ | $t$ (exercices de L3) |
| géométrie | droite | $\mathcal{D}$ | |
| géométrie | deux droites du plan | $\mathcal{D}_1,\mathcal{D}_2$ | $D_1, D_2$ (L3) |
| géométrie | plan | $\mathcal{P}$ | |
| géométrie | second plan | $\Pi$ | |
| géométrie | point donné et ses coordonnées | $M_0(x_0,y_0,z_0)$ | |
| géométrie | point courant | $M(x,y,z)$ | |
| géométrie | vecteur directeur d'une droite | $\vec u(\alpha,\beta,\gamma)$ | |
| géométrie | vecteurs directeurs d'un plan | $\vec u_1,\vec u_2$ | |
| géométrie | paramètre d'une droite | $t$ | |
| géométrie | paramètres d'un plan | $t_1,t_2$ | |
| géométrie | coefficients d'une équation cartésienne | $a,b,c$ | |
| géométrie | points définissant le plan de l'exemple | $A,B,C$ | |
| géométrie | point de la droite d'intersection (dernier exemple) | $N$ | $A$ (L2:p11) |

## Changements locaux à annoncer dans le cours
- Début du chapitre : « $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$ ».
- III.B : « Dans la suite, on note $a,b,c,d$ les coefficients et $e,f$ le second membre d'un système de deux équations à deux inconnues $x,y$ ».
- IV.A.1, exemple R88 : $a,b,c$ sont les paramètres du second membre. Les exercices R89 et R93 gardent leurs lettres ($t$, puis $a,b$).
- IV.B et IV.C : $a,b,c$ (et $d$, ou $e$ pour une droite) sont les coefficients d'une équation cartésienne ; $A,B,C$ sont des points et non des matrices ; $t$ est un paramètre géométrique.
- IV.C.1 : le système 2×2 reprend $a,b,c,d,e,f$ de III.B ; $c,d$ y sont les coefficients de la seconde droite.
- Exemples à inconnues $x,y,z$ (et $w$) : gardées, elles remplacent $x_1,x_2,x_3$ (et $x_4$).
- Les exemples numérotés $(S_1),(S_2),(S_3)$ et $(S_m)$ gardent leur nom ; leurs ensembles de solutions sont $\mathcal{S}_1,\mathcal{S}_2,\mathcal{S}_3$ et $\mathcal{S}_m$.
