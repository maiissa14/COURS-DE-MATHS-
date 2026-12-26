// ---- Partie I ----
// Petits outils de dessin de cette partie.
const MA1 = (() => {
  const svg = (w, h, c) => `<svg viewBox="0 0 ${w} ${h}" style="max-width:${w}px;width:100%;height:auto">${c}</svg>`;
  const ligne = (a, b, c = 'var(--mut)', tirets) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="1.5"${tirets ? ' stroke-dasharray="5 4"' : ''}/>`;
  const fleche = (a, b, c = 'var(--mut)') => {
    const t = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const q = d => `${b[0] - 9 * Math.cos(t + d)},${b[1] - 9 * Math.sin(t + d)}`;
    return ligne(a, b, c) + `<polygon points="${b[0]},${b[1]} ${q(.38)} ${q(-.38)}" fill="${c}"/>`;
  };
  const texte = (x, y, s, c = 'var(--ink)') => `<text x="${x}" y="${y}" fill="${c}" font-size="15" font-style="italic" text-anchor="middle">${s}</text>`;
  const point = p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="var(--red)"/>`;
  // vecteur colonne centré en (x, y)
  const col = (x, y, l) => {
    const h = l.length * 17, w = Math.max(...l.map(s => s.length)) * 4.5 + 6;
    return l.map((s, i) => texte(x, y - h / 2 + 13 + i * 17, s)).join('') +
      `<path d="M${x - w} ${y - h / 2}q-7 ${h / 2} 0 ${h}M${x + w} ${y - h / 2}q7 ${h / 2} 0 ${h}" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`;
  };
  const axes = (O, xm, ym, xg, yg) => fleche([xg, O[1]], [xm, O[1]]) + fleche([O[0], yg], [O[0], ym]) +
    texte(xm - 2, O[1] + 18, 'x') + texte(O[0] + 14, ym + 8, 'y') + texte(O[0] - 12, O[1] + 17, 'O');
  const vec = (O, p) => fleche(O, p, 'var(--ink)') + point(p);
  return { svg, ligne, fleche, texte, point, col, axes, vec };
})();
FG["ev-dim-finie-appli-3-p6-1"] = () => { const m = MA1, O = [180, 160];
  return m.svg(360, 190, m.axes(O, 340, 12, 20, 184) + m.vec(O, [290, 60]) + m.vec(O, [70, 60]) +
    m.col(322, 60, ['x', 'y']) + m.col(36, 60, ['−x', 'y']) + m.ligne([70, 60], [290, 60], 'var(--mut)', 1)); };
FG["ev-dim-finie-appli-3-p6-2"] = () => { const m = MA1, O = [80, 130];
  return m.svg(320, 260, m.axes(O, 290, 12, 20, 250) + m.vec(O, [220, 45]) + m.vec(O, [220, 215]) +
    m.col(255, 45, ['x', 'y']) + m.col(258, 215, ['x', '−y']) + m.ligne([220, 45], [220, 215], 'var(--mut)', 1)); };
FG["ev-dim-finie-appli-3-p6-3"] = () => { const m = MA1, O = [60, 230];
  return m.svg(320, 270, m.axes(O, 300, 12, 15, 262) + m.ligne(O, [235, 55], 'var(--mut)', 1) + m.texte(272, 55, '(y = x)') +
    m.vec(O, [225, 175]) + m.vec(O, [115, 65]) + m.ligne([115, 65], [225, 175], 'var(--mut)', 1) +
    m.col(260, 175, ['x', 'y']) + m.col(84, 65, ['y', 'x'])); };
FG["ev-dim-finie-appli-3-p7-1"] = () => { const m = MA1, O = [80, 200];
  return m.svg(320, 240, m.axes(O, 300, 12, 20, 232) + m.vec(O, [245, 70]) + m.point([135, 156.7]) +
    m.col(135, 125, ['x', 'y']) + m.col(245, 36, ['λx', 'λy'])); };
FG["ev-dim-finie-appli-3-p7-2"] = () => { const m = MA1, O = [70, 240];
  return m.svg(320, 280, m.axes(O, 300, 40, 15, 272) + m.vec(O, [230, 135]) + m.vec(O, [122, 56]) +
    `<path d="M230 135A191.3 191.3 0 0 0 122 56" fill="none" stroke="var(--mut)" stroke-dasharray="5 4"/>` +
    `<path d="M120 240A50 50 0 0 0 111.8 212.6" fill="none" stroke="var(--red)" stroke-width="1.5"/>` +
    `<path d="M120.2 207.1A60 60 0 0 0 86.4 182.3" fill="none" stroke="var(--ink)" stroke-width="1.5"/>` +
    m.texte(133, 228, 'α', 'var(--red)') + m.texte(112, 184, 'θ') + m.texte(170, 195, 'r', 'var(--mut)') +
    m.col(264, 135, ['x', 'y']) + m.col(122, 26, ['x′', 'y′'])); };
FG["ev-dim-finie-appli-3-p8-1"] = () => { const m = MA1, O = [60, 160];
  return m.svg(320, 215, m.axes(O, 300, 12, 15, 205) + m.vec(O, [240, 70]) + m.ligne([240, 70], [240, 160], 'var(--mut)', 1) +
    m.point([240, 160]) + m.col(240, 40, ['x', 'y']) + m.col(240, 190, ['x', '0'])); };
FG["ev-dim-finie-appli-3-p9-1"] = () => { const m = MA1, O = [90, 180];
  return m.svg(320, 290, m.fleche(O, [300, 180]) + m.fleche(O, [90, 14]) + m.fleche(O, [16, 272]) +
    m.texte(300, 198, 'y') + m.texte(104, 20, 'z') + m.texte(12, 262, 'x') + m.texte(76, 178, 'O') +
    m.vec(O, [180, 50]) + m.vec(O, [180, 218]) + m.ligne([180, 50], [180, 218], 'var(--mut)', 1) +
    m.ligne([59.8, 218], [180, 218], 'var(--mut)', 1) + m.ligne([210.8, 180], [180, 218], 'var(--mut)', 1) +
    m.col(214, 50, ['x', 'y', 'z']) + m.col(214, 248, ['x', 'y', '0'])); };

COURS({
R1:{h:R`Écris $x$ avec les vecteurs de la base.`, t:R`La matrice d'un vecteur, c'est la colonne de ses coordonnées dans la base choisie.`,
 v:[[R`x=(5,1)=3\,(1,1)+2\,(1,-1)`,R`On écrit $x$ avec les vecteurs de la base $\big((1,1),(1,-1)\big)$.`],
    [[["vecteur de la base","$(1,1)$","$(1,-1)$"],["coordonnée",["$3$","on"],["$2$","on"]]],R`On relève les coefficients, dans l'ordre des vecteurs de la base.`],
    [R`\operatorname{Mat}_{\mathcal B}(x)=\begin{pmatrix}3\\2\end{pmatrix}`,R`On les empile en une colonne.`],
    [R`x=\sum_{k=1}^{n}x_ke_k\;\longrightarrow\;\begin{pmatrix}x_1\\\vdots\\x_n\end{pmatrix}`,R`En général : la ligne numéro $k$ contient la coordonnée sur $e_k$. Changer l'ordre de la base change la colonne.`]]},
R3e:{t:R`Un même vecteur a des colonnes différentes dans des bases différentes. Précise toujours la base.`},
R5e:{t:R`On confond la colonne à $n$ lignes et le $n$-uplet de $\K^n$. C'est ce qui permet d'écrire $AX$ quand $X$ est un vecteur de $\K^p$.`},
R6:{h:R`Que devient la colonne quand on additionne deux vecteurs ?`, p:R`Montre la linéarité, puis regarde la réciproque de $\Phi$.`, t:R`Passer d'un vecteur à sa colonne de coordonnées ne perd rien et respecte les calculs.`,
 v:[[R`x=2e_1+e_2\;\longmapsto\;\begin{pmatrix}2\\1\end{pmatrix}`,R`Chaque vecteur a sa colonne.`],
    [R`y=e_1+3e_2\;\longmapsto\;\begin{pmatrix}1\\3\end{pmatrix}`,R`Un deuxième vecteur, sa colonne.`],
    [R`x+y=3e_1+4e_2\;\longmapsto\;\begin{pmatrix}3\\4\end{pmatrix}`,R`La colonne d'une somme est la somme des colonnes.`],
    [R`E\;\xrightarrow{\ \sim\ }\;\K^n`,R`Et chaque colonne vient d'un seul vecteur : travailler dans $E$ revient à travailler dans $\K^n$.`]],
 g:[[R`x=\sum_{k=1}^{n}x_ke_k,\quad y=\sum_{k=1}^{n}y_ke_k`,R`On prend $x,y\in E$ et on les écrit dans $\mathcal B=(e_1,\ldots,e_n)$. On prend aussi $\lambda\in\K$.`],
    [R`\lambda x+y=\sum_{k=1}^{n}\z{(\lambda x_k+y_k)}\,e_k`,R`On regroupe les deux sommes vecteur par vecteur.`],
    [R`\operatorname{Mat}_{\mathcal B}(\lambda x+y)=\begin{pmatrix}\lambda x_1+y_1\\\vdots\\\lambda x_n+y_n\end{pmatrix}`,R`La décomposition dans une base est unique : ces coefficients sont bien les coordonnées de $\lambda x+y$.`],
    [R`\Phi(\lambda x+y)=\lambda\,\Phi(x)+\Phi(y)`,R`On coupe la colonne en deux colonnes : $\Phi$ est linéaire.`],
    [R`\Psi:(x_1,\ldots,x_n)\longmapsto\sum_{k=1}^{n}x_ke_k`,R`Cette application est bijective de $\K^n$ sur $E$, parce que $\mathcal B$ est une base.`],
    [R`\Phi=\Psi^{-1}`,R`$\Phi$ fait le chemin inverse, donc elle est bijective. C'est un isomorphisme.`]]},
R7:{h:R`Une colonne par vecteur.`, t:R`On met côte à côte les colonnes de coordonnées des vecteurs de la famille.`,
 v:[[[["","$x_1=e_1+2e_2$","$x_2=3e_2$","$x_3=e_1-e_2$"],["sur $e_1$","$1$","$0$","$1$"],["sur $e_2$","$2$","$3$","$-1$"]],R`Trois vecteurs dans un espace de dimension $2$ : on lit les coordonnées de chacun.`],
    [R`\operatorname{Mat}_{\mathcal B}(x_1,x_2,x_3)=\begin{pmatrix}1&0&1\\2&3&-1\end{pmatrix}`,R`La colonne $j$ est celle de $x_j$.`],
    [R`n\text{ lignes},\qquad p\text{ colonnes}`,R`Autant de lignes que la dimension de $E$, autant de colonnes que de vecteurs. Ici $(2,3)$.`]]},
R9e:{t:R`Le schéma se lit dans les deux sens : au-dessus des colonnes les vecteurs, à droite des lignes les vecteurs de la base. Le coefficient $a_{i,j}$ est la coordonnée de $x_j$ sur $e_i$.`},
R10e:{t:R`Connaître $u$ sur une base de $E$, c'est la connaître partout. Chaque image $u(e_j)$ se code par $n$ coordonnées dans la base de $F$ : en tout $np$ nombres.`},
R11:{h:R`Que mets-tu dans la colonne $j$ ?`, t:R`La matrice de $u$ range en colonnes les coordonnées, dans la base d'arrivée, des images des vecteurs de la base de départ.`,
 v:[[R`u(x_1,x_2,x_3)=(x_1+x_2-x_3,\;x_1-2x_2+3x_3)`,R`Une application de $\R^3$ dans $\R^2$, avec les bases canoniques.`],
    [[["","$u(e_1)$","$u(e_2)$","$u(e_3)$"],["sur $f_1$",["$1$","on new"],["?","h"],["?","h"]],["sur $f_2$",["$1$","on new"],["?","h"],["?","h"]]],R`Première colonne : $u(e_1)=(1,1)$.`],
    [[["","$u(e_1)$","$u(e_2)$","$u(e_3)$"],["sur $f_1$","$1$",["$1$","on new"],["?","h"]],["sur $f_2$","$1$",["$-2$","on new"],["?","h"]]],R`Deuxième colonne : $u(e_2)=(1,-2)$.`],
    [[["","$u(e_1)$","$u(e_2)$","$u(e_3)$"],["sur $f_1$","$1$","$1$",["$-1$","on new"]],["sur $f_2$","$1$","$-2$",["$3$","on new"]]],R`Troisième colonne : $u(e_3)=(-1,3)$.`],
    [R`\operatorname{Mat}_{\mathcal B,\mathcal C}(u)\in\mathcal M_{n,p}(\K)`,R`Lignes : dimension de l'arrivée. Colonnes : dimension du départ. Le piège est de les inverser.`]]},
R12e:{t:R`La colonne $j$ est $u(e_j)$, écrit dans la base d'arrivée : $u(e_j)=\sum_{i=1}^{n}a_{i,j}f_i$. La somme porte sur $i$, le numéro de ligne.`},
R13e:{t:R`La taille ne dépend que des dimensions. Les coefficients, eux, changent avec les bases.`},
R15e:{t:R`Construire : calculer les $u(e_j)$ et les ranger en colonnes. Interpréter : lire la colonne $j$ comme les coordonnées de $u(e_j)$.`},
R21:{h:R`Même base au départ et à l'arrivée.`, t:R`Pour un endomorphisme, on utilise en général la même base $\mathcal B$ des deux côtés.`,
 v:[[R`u:(x_1,x_2)\longmapsto(x_1+x_2,\;x_1-x_2)`,R`Ici le départ et l'arrivée sont le même espace $\K^2$.`],
    [[["","$u(e_1)$","$u(e_2)$"],["sur $e_1$",["$1$","on"],["$1$","on"]],["sur $e_2$",["$1$","on"],["$-1$","on"]]],R`On décompose les images dans la base de départ elle-même.`],
    [R`\operatorname{Mat}_{\mathcal B}(u)=\operatorname{Mat}_{\mathcal B,\mathcal B}(u)\in\mathcal M_n(\K)`,R`La matrice est carrée. Une seule base en indice veut dire : la même des deux côtés.`]]},
R22e:{t:R`La matrice d'un endomorphisme est carrée, et sa colonne $j$ contient les coordonnées de $u(e_j)$ dans $\mathcal B$. On peut prendre deux bases différentes, mais il faut alors noter les deux.`},
R23:{h:R`Représenter, c'est être la matrice dans une certaine base.`, t:R`Une matrice représente $u$ dès qu'il existe une base où elle est la matrice de $u$.`,
 v:[[R`u(e_1)=e_1,\quad u(e_2)=-e_2`,R`Dans la base $(e_1,e_2)$, on lit $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.`],
    [R`u(e_2)=-e_2,\quad u(e_1)=e_1`,R`Dans la base $(e_2,e_1)$, on lit $\begin{pmatrix}-1&0\\0&1\end{pmatrix}$.`],
    [R`\begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad\begin{pmatrix}-1&0\\0&1\end{pmatrix}`,R`Les deux matrices représentent le même $u$.`],
    [R`A=\operatorname{Mat}_{\mathcal B}(u)`,R`« $A$ représente $u$ dans $\mathcal B$ » désigne une base précise ; « $A$ représente $u$ » dit seulement qu'il en existe une.`]]},
R32:{h:R`Comment calcule-t-on la colonne $j$ de $u+v$ ?`, t:R`La matrice d'une combinaison linéaire d'applications est la même combinaison de leurs matrices.`,
 v:[[[["","$e_1$","$e_2$"],["image par $u$","$(1,0)$","$(2,1)$"],["image par $v$","$(0,1)$","$(1,1)$"]],R`Deux applications, mêmes bases.`],
    [R`(2u+v)(e_1)=2\,(1,0)+(0,1)=(2,1)`,R`Une colonne se calcule à partir des colonnes de $u$ et de $v$.`],
    [R`2\begin{pmatrix}1&2\\0&1\end{pmatrix}+\begin{pmatrix}0&1\\1&1\end{pmatrix}=\begin{pmatrix}2&5\\1&3\end{pmatrix}`,R`C'est donc le même calcul sur les matrices entières.`],
    [R`\operatorname{Mat}(\lambda u+\mu v)=\lambda\operatorname{Mat}(u)+\mu\operatorname{Mat}(v)`,R`Il faut les mêmes bases $\mathcal B$ et $\mathcal C$ partout.`]]},
R33:{h:R`Une matrice donnée vient de combien d'applications ?`, p:R`Linéarité colonne par colonne, puis une application est fixée par les images d'une base.`, t:R`Une fois les bases choisies, les applications linéaires et les matrices $(n,p)$ se correspondent une à une.`,
 v:[[R`\begin{pmatrix}1&2\\0&1\\3&0\end{pmatrix}`,R`Partons d'une matrice $(3,2)$.`],
    [R`u(e_1)=f_1+3f_3,\qquad u(e_2)=2f_1+f_2`,R`Elle dicte les images des vecteurs de base, donc une application $u$.`],
    [R`u\;\longleftrightarrow\;\operatorname{Mat}_{\mathcal B,\mathcal C}(u)`,R`Aucune matrice n'est oubliée, et deux applications différentes n'ont pas la même matrice.`],
    [R`\mathcal L(E,F)\;\xrightarrow{\ \sim\ }\;\mathcal M_{n,p}(\K)`,R`Les sommes et les multiples sont respectés. La correspondance change si on change les bases.`]],
 g:[[R`A=\operatorname{Mat}(u),\;B=\operatorname{Mat}(v),\;C=\operatorname{Mat}(\lambda u+v)`,R`Linéarité : on nomme les trois matrices, avec les mêmes bases $\mathcal B=(e_j)$ et $\mathcal C=(f_i)$.`],
    [R`(\lambda u+v)(e_j)=\sum_{i=1}^{n}c_{i,j}f_i`,R`C'est la définition de la colonne $j$ de $C$.`],
    [R`(\lambda u+v)(e_j)=\lambda u(e_j)+v(e_j)=\sum_{i=1}^{n}\z{(\lambda a_{i,j}+b_{i,j})}f_i`,R`On calcule la même image d'une autre façon, avec les colonnes de $A$ et de $B$.`],
    [R`c_{i,j}=\lambda a_{i,j}+b_{i,j}`,R`La décomposition dans la base $\mathcal C$ est unique. Donc $C=\lambda A+B$.`],
    [R`u(e_j)=\sum_{i=1}^{n}a_{i,j}f_i\quad(1\leqslant j\leqslant p)`,R`Bijectivité : on part de n'importe quelle matrice $A$ et on cherche $u$ avec ces images.`],
    [R`\exists!\,u\in\mathcal L(E,F),\quad\Phi(u)=A`,R`Une application linéaire est fixée, de façon unique, par les images d'une base. $\Phi$ est donc bijective.`]]},
R34e:{t:R`Surjectivité : toute matrice est la matrice d'une application. Injectivité : même matrice (dans les mêmes bases) veut dire même application.`},
R35:{h:R`Compte les coefficients d'une matrice.`, p:R`Utilise l'isomorphisme avec les matrices.`, t:R`L'espace des applications linéaires a pour dimension le produit des deux dimensions.`,
 v:[[R`\dim E=2,\quad\dim F=3`,R`Une application de $E$ dans $F$ a une matrice $(3,2)$.`],
    [[[["$a_{11}$","on"],["$a_{12}$","on"]],[["$a_{21}$","on"],["$a_{22}$","on"]],[["$a_{31}$","on"],["$a_{32}$","on"]]],R`Il y a $6$ cases libres.`],
    [R`\dim\mathcal L(E,F)=\dim E\times\dim F`,R`Un nombre à choisir par case : $np$ degrés de liberté.`]],
 g:[[R`p=\dim E,\qquad n=\dim F`,R`On note les deux dimensions.`],
    [R`\mathcal L(E,F)\simeq\mathcal M_{n,p}(\K)`,R`C'est le théorème~\ref{e:R33}.`],
    [R`\dim\mathcal L(E,F)=\dim\mathcal M_{n,p}(\K)`,R`Deux espaces isomorphes, dont l'un est de dimension finie, ont la même dimension.`],
    [R`\dim\mathcal L(E,F)=\z{np}=\dim E\times\dim F`,R`Les matrices $(n,p)$ forment un espace de dimension $np$.`]]},
R36:{h:R`Applique le cas général avec $F=E$.`, t:R`Les endomorphismes de $E$ correspondent aux matrices carrées, et $\dim\mathcal L(E)=(\dim E)^2$.`,
 v:[[R`\dim E=2`,R`Un endomorphisme se code par une matrice $2\times2$.`],
    [R`\begin{pmatrix}a&b\\c&d\end{pmatrix}`,R`Quatre nombres libres : $\dim\mathcal L(E)=4$.`],
    [R`\mathcal L(E)\xrightarrow{\ \sim\ }\mathcal M_n(\K),\qquad\dim=n^2`,R`En général. La même base sert au départ et à l'arrivée.`]]},
R37:{h:R`Quelle application fabrique-t-on avec un produit matriciel ?`, t:R`Toute matrice $(n,p)$ définit une application linéaire de $\K^p$ dans $\K^n$ : on multiplie.`,
 v:[[R`A=\begin{pmatrix}0&1&2\\3&4&5\end{pmatrix}`,R`Une matrice à $2$ lignes et $3$ colonnes.`],
    [R`AX=\begin{pmatrix}0&1&2\\3&4&5\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}`,R`On ne peut la multiplier que par une colonne à $3$ lignes.`],
    [R`u_A(x,y,z)=(y+2z,\;3x+4y+5z)`,R`Le résultat a $2$ composantes.`],
    [R`u_A:\K^p\to\K^n,\quad X\mapsto AX`,R`En général. Attention : $p$ (colonnes) au départ, $n$ (lignes) à l'arrivée.`]]},
R38:{h:R`Que vaut $A$ fois un vecteur de base ?`, p:R`Regarde la colonne $j$.`, t:R`Dans les bases canoniques, la matrice de $u_A$ est $A$ elle-même.`,
 v:[[R`A=\begin{pmatrix}1&2\\3&4\end{pmatrix}`,R`On regarde $u_A:X\mapsto AX$.`],
    [R`u_A(E_1)=\begin{pmatrix}1\\3\end{pmatrix},\quad u_A(E_2)=\begin{pmatrix}2\\4\end{pmatrix}`,R`Les images des vecteurs canoniques sont les colonnes de $A$.`],
    [R`\operatorname{Mat}_{\mathcal B_0,\mathcal C_0}(u_A)=A`,R`Vrai pour les bases canoniques. Dans d'autres bases, la matrice change en général.`]],
 g:[[R`\mathcal B_0=(E_1,\ldots,E_p)`,R`On note la base canonique de $\K^p$. On applique la définition~\ref{e:R11}.`],
    [R`u_A(E_j)=AE_j`,R`C'est la définition de $u_A$.`],
    [R`AE_j=\z{\text{colonne }j\text{ de }A}`,R`Propriété~\ref{e:R39}.`],
    [R`\operatorname{Mat}_{\mathcal C_0}\big(u_A(E_j)\big)=\text{colonne }j\text{ de }A`,R`Dans la base canonique, les coordonnées d'un vecteur sont ses composantes.`],
    [R`\operatorname{Mat}_{\mathcal B_0,\mathcal C_0}(u_A)=A`,R`Toutes les colonnes coïncident.`]]},
R39:{h:R`Que garde-t-on quand $X$ n'a qu'un seul $1$ ?`, t:R`Multiplier $A$ par le $j$-ème vecteur canonique extrait la colonne $j$.`,
 v:[[R`\begin{pmatrix}5&7&9\\1&2&3\end{pmatrix}\begin{pmatrix}0\\1\\0\end{pmatrix}`,R`Le seul $1$ est en position $2$.`],
    [R`0\begin{pmatrix}5\\1\end{pmatrix}+1\begin{pmatrix}7\\2\end{pmatrix}+0\begin{pmatrix}9\\3\end{pmatrix}`,R`$AX$ est la somme des colonnes de $A$ pondérées par les composantes de $X$.`],
    [R`=\begin{pmatrix}7\\2\end{pmatrix}`,R`Il ne reste que la colonne $2$.`],
    [R`AE_j=C_j`,R`En général. À droite de $A$, on extrait une colonne, jamais une ligne.`]]},
R40:{h:R`Que se passe-t-il si $A$ est carrée ?`, t:R`Si $A$ est carrée, $u_A$ va de $\K^n$ dans lui-même : c'est un endomorphisme.`,
 v:[[R`A=\begin{pmatrix}0&1\\1&0\end{pmatrix}`,R`Une matrice carrée $2\times2$.`],
    [R`u_A(x,y)=(y,x)`,R`On part de $\K^2$ et on y reste.`],
    [R`u_A\in\mathcal L(\K^n)`,R`On peut donc composer $u_A$ avec elle-même. Si $A$ n'est pas carrée, ce n'est pas possible.`]]},
R43e:{t:R`Une application de $\R^p$ dans $\R^n$ se décrit par $n$ fonctions de $p$ variables : une par composante du résultat.`},
R44:{h:R`Range les coefficients de chaque ligne.`, t:R`Si chaque composante est une expression linéaire, l'application s'écrit $u(X)=AX$.`,
 v:[[R`\begin{cases}y_1=2x_1-x_2\\y_2=3x_2+x_3\end{cases}`,R`Deux expressions linéaires en trois variables.`],
    [[["","$x_1$","$x_2$","$x_3$"],["$y_1$","$2$","$-1$",["$0$","on"]],["$y_2$",["$0$","on"],"$3$","$1$"]],R`On range les coefficients. Une variable absente donne un $0$.`],
    [R`\begin{pmatrix}y_1\\y_2\end{pmatrix}=\begin{pmatrix}2&-1&0\\0&3&1\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}`,R`Une ligne par résultat, une colonne par variable.`],
    [R`u(X)=AX,\quad A\in\mathcal M_{n,p}(\R)`,R`Une constante ou un $x_1x_2$ interdirait cette écriture.`]]},
R45:{h:R`Des $0$ et un seul $1$.`, t:R`Le $k$-ième vecteur canonique a un $1$ à la place $k$ et des $0$ ailleurs.`,
 v:[[R`e_1=\begin{pmatrix}1\\0\\0\end{pmatrix},\;e_2=\begin{pmatrix}0\\1\\0\end{pmatrix},\;e_3=\begin{pmatrix}0\\0\\1\end{pmatrix}`,R`Dans $\R^3$ : le $1$ descend d'une place à chaque fois.`],
    [R`\begin{pmatrix}4\\-2\\7\end{pmatrix}=4e_1-2e_2+7e_3`,R`Les coordonnées d'un vecteur sont alors ses composantes.`],
    [R`X=x_1e_1+\cdots+x_pe_p`,R`En général dans $\R^p$. C'est propre à cette base.`]]},
R46:{h:R`Pense aux images des vecteurs canoniques.`, p:R`Pour la réciproque, prends pour colonnes de $A$ les $u(e_j)$.`, t:R`Les applications linéaires de $\R^p$ dans $\R^n$ sont exactement les multiplications par une matrice.`,
 v:[[R`u(x,y)=(x+2y,\;3x)`,R`Une application linéaire.`],
    [R`u(e_1)=\begin{pmatrix}1\\3\end{pmatrix},\quad u(e_2)=\begin{pmatrix}2\\0\end{pmatrix}`,R`On calcule les images des vecteurs canoniques.`],
    [R`u(X)=\begin{pmatrix}1&2\\3&0\end{pmatrix}X`,R`Mises en colonnes, elles donnent la matrice.`],
    [R`u\text{ linéaire}\iff u(X)=AX`,R`En général. $u(x)=x^2$ ou $u(x)=x+1$ n'ont pas cette forme : elles ne sont pas linéaires.`]],
 g:[[R`u(X+X')=A(X+X')=u(X)+u(X')`,R`Sens « si $u(X)=AX$ » : le produit matriciel est distributif.`],
    [R`u(\lambda X)=A(\lambda X)=\lambda\,u(X)`,R`Un scalaire sort du produit. Donc $u$ est linéaire.`],
    [R`A=\big(u(e_1)\;\cdots\;u(e_p)\big)`,R`Réciproque : $u$ est supposée linéaire. On construit $A$ avec ces colonnes.`],
    [R`X=x_1e_1+\cdots+x_pe_p`,R`On décompose un vecteur $X$ quelconque dans la base canonique.`],
    [R`AX=x_1Ae_1+\cdots+x_pAe_p`,R`On développe le produit et on sort les scalaires.`],
    [R`AX=x_1\z{u(e_1)}+\cdots+x_p\z{u(e_p)}`,R`$Ae_j$ est la colonne $j$ de $A$, c'est-à-dire $u(e_j)$.`],
    [R`AX=u(x_1e_1+\cdots+x_pe_p)=u(X)`,R`On utilise la linéarité de $u$ dans l'autre sens. C'est le résultat.`]]},
R47:{h:R`Que vaut $Ae_j$ ?`, t:R`Les colonnes de la matrice de $u$ sont les images des vecteurs canoniques.`,
 v:[[R`u(x,y)=(x-y,\;2x,\;y)`,R`De $\R^2$ dans $\R^3$.`],
    [R`u(e_1)=u(1,0)=(1,2,0)`,R`Première colonne.`],
    [R`u(e_2)=u(0,1)=(-1,0,1)`,R`Deuxième colonne.`],
    [R`\operatorname{Mat}(u)=\begin{pmatrix}1&-1\\2&0\\0&1\end{pmatrix}`,R`On les accole. Cela suppose $u$ linéaire et les bases canoniques.`]]},
R48e:{t:R`Une application linéaire envoie toujours $0$ sur $0$. Si $u(0)\neq0$, elle n'est pas linéaire.`},
R56e:{t:R`Une translation de vecteur non nul déplace l'origine : elle n'est pas linéaire et n'a donc pas de matrice.`}
});

EXEMPLES({
R2:{q:R`Dans $\R^2$, on pose $\mathcal B=\big((1,1),(1,-1)\big)$ et $x=(5,1)$. Donne la colonne de $x$ dans la base canonique, puis dans $\mathcal B$.`, h:R`Cherche $a,b$ avec $x=a(1,1)+b(1,-1)$.`,
 g:[[R`x=5e_1+e_2\Rightarrow\operatorname{Mat}_{\mathcal B_0}(x)=\begin{pmatrix}5\\1\end{pmatrix}`,R`Dans la base canonique, on lit les composantes.`],
    [R`a+b=5,\qquad a-b=1`,R`On écrit $x=a(1,1)+b(1,-1)$ composante par composante.`],
    [R`a=3,\qquad b=2`,R`On additionne puis on soustrait les deux équations.`],
    [R`\operatorname{Mat}_{\mathcal B}(x)=\begin{pmatrix}3\\2\end{pmatrix}`,R`Même vecteur, autre colonne.`]]},
R4:{q:R`Quelle est la colonne de $x=(x_1,\ldots,x_n)\in\K^n$ dans la base canonique ?`, h:R`Décompose $x$ sur les $e_k$.`,
 g:[[R`x=\sum_{k=1}^{n}x_ke_k`,R`Chaque $e_k$ porte la composante numéro $k$.`],
    [R`\operatorname{Mat}_{\mathcal B_0}(x)=\begin{pmatrix}x_1\\\vdots\\x_n\end{pmatrix}`,R`Les coordonnées sont les composantes : c'est propre à la base canonique.`]]},
R16:{q:R`$u\in\mathcal L(\R_2[X])$ a pour matrice $\begin{pmatrix}1&0&2\\3&1&4\\0&4&5\end{pmatrix}$ dans $(1,X,X^2)$. Que valent $u(1),u(X),u(X^2)$ ?`, h:R`Lis les colonnes.`,
 g:[[R`u(1)=1+3X`,R`Colonne $1$ : $(1,3,0)$, à mettre devant $1,X,X^2$.`],
    [R`u(X)=X+4X^2`,R`Colonne $2$ : $(0,1,4)$.`],
    [R`u(X^2)=2+4X+5X^2`,R`Colonne $3$ : $(2,4,5)$.`]]},
R17:{q:R`Donne la matrice, dans les bases canoniques, de $u:(x_1,x_2,x_3)\mapsto(x_1+x_2+x_3,\;x_1+2x_2+3x_3)$.`, h:R`Calcule les images de $e_1,e_2,e_3$.`,
 g:[[R`u(e_1)=(1,1)`,R`On remplace $x_1$ par $1$ et les autres par $0$.`],
    [R`u(e_2)=(1,2),\qquad u(e_3)=(1,3)`,R`De même.`],
    [R`\begin{pmatrix}1&1&1\\1&2&3\end{pmatrix}`,R`On range les images en colonnes : $2$ lignes, $3$ colonnes.`]]},
R18:{q:R`Donne la matrice, dans les bases canoniques, de $u:\K_2[X]\to\K^3$, $P\mapsto\big(P(a),P'(a),P''(a)\big)$.`, h:R`Calcule $u(1)$, $u(X)$, $u(X^2)$.`,
 g:[[R`u(1)=(1,0,0)`,R`Un polynôme constant a des dérivées nulles.`],
    [R`u(X)=(a,1,0)`,R`La dérivée de $X$ vaut $1$.`],
    [R`u(X^2)=(a^2,2a,2)`,R`On dérive deux fois puis on évalue en $a$.`],
    [R`\begin{pmatrix}1&a&a^2\\0&1&2a\\0&0&2\end{pmatrix}`,R`Les trois images en colonnes.`]]},
R19:{q:R`$u(x_1,x_2,x_3)=(x_1+x_2-x_3,\;x_1-2x_2+3x_3)$. Quelle est sa matrice dans les bases canoniques ?`, h:R`Une colonne par vecteur de base de $\R^3$.`,
 g:[[R`u(e_1)=(1,1)=f_1+f_2`,R`Colonne $1$.`],
    [R`u(e_2)=(1,-2)=f_1-2f_2`,R`Colonne $2$.`],
    [R`u(e_3)=(-1,3)=-f_1+3f_2`,R`Colonne $3$.`],
    [R`\begin{pmatrix}1&1&-1\\1&-2&3\end{pmatrix}`,R`On remarque que les lignes reprennent les coefficients des deux expressions.`]]},
R20:{q:R`Même $u$. Quelle est sa matrice dans $\mathcal B=\big((1,1,0),(1,0,1),(0,1,1)\big)$ et $\mathcal C=\big((1,0),(1,1)\big)$ ?`, h:R`Calcule $u(\varepsilon_j)$, puis décompose dans $\mathcal C$.`,
 g:[[R`a\,\varphi_1+b\,\varphi_2=(a+b,\;b)`,R`On lit la forme d'un vecteur dans $\mathcal C$ : $b$ est la seconde composante, $a$ la première moins $b$.`],
    [R`u(\varepsilon_1)=(2,-1)=3\varphi_1-\varphi_2`,R`$b=-1$ et $a=2-(-1)=3$.`],
    [R`u(\varepsilon_2)=(0,4)=-4\varphi_1+4\varphi_2`,R`$b=4$ et $a=-4$.`],
    [R`u(\varepsilon_3)=(0,1)=-\varphi_1+\varphi_2`,R`$b=1$ et $a=-1$.`],
    [R`\begin{pmatrix}3&-4&-1\\-1&4&1\end{pmatrix}`,R`Les coordonnées (pas les images elles-mêmes) en colonnes. La matrice a changé avec les bases.`]]},
R24:{q:R`Quelle est la matrice de $\operatorname{Id}_E$ dans une base $\mathcal B$ de $E$ ?`, h:R`Que vaut $\operatorname{Id}_E(e_j)$ ?`,
 g:[[R`\operatorname{Id}_E(e_j)=e_j`,R`L'identité ne change rien.`],
    [R`\operatorname{Mat}_{\mathcal B}(\operatorname{Id}_E)=I_n`,R`La colonne $j$ a un $1$ à la ligne $j$. C'est faux si la base d'arrivée est différente.`]]},
R25:{q:R`Quelles sont les matrices de l'homothétie $x\mapsto\lambda x$ et de la symétrie $x\mapsto-x$ ?`, h:R`Image de chaque vecteur de base.`,
 g:[[R`h_\lambda(e_j)=\lambda e_j`,R`Chaque colonne a $\lambda$ sur la diagonale et des $0$ ailleurs.`],
    [R`\operatorname{Mat}_{\mathcal B}(h_\lambda)=\lambda I_n`,R`Et cela dans toute base.`],
    [R`\operatorname{Mat}_{\mathcal B}(s)=-I_n`,R`C'est le cas $\lambda=-1$.`]]},
R26:{q:R`Donne la matrice de $u(x_1,x_2)=(x_1+x_2,\;x_1-x_2)$ dans la base canonique.`, h:R`Calcule $u(e_1)$ et $u(e_2)$.`,
 g:[[R`u(e_1)=(1,1)`,R`Colonne $1$.`],[R`u(e_2)=(1,-1)`,R`Colonne $2$.`],[R`\begin{pmatrix}1&1\\1&-1\end{pmatrix}`,R`On accole les deux colonnes.`]]},
R27:{q:R`Quelle est la matrice de la rotation d'angle $\theta$ dans la base canonique de $\R^2$ ?`, h:R`Place $e_1$ et $e_2$ sur le cercle et tourne-les.`,
 v:[[plan([[1,0,"e₁",1],[0,1,"e₂"]],{cercle:1}),R`Les deux vecteurs de base.`],
    [plan([[.8,.6,"r(e₁)",1],[0,1,"e₂"]],{cercle:1}),R`$e_1$ tourne de $\theta$ : $(\cos\theta,\sin\theta)$. C'est la colonne $1$.`],
    [plan([[.8,.6,"r(e₁)"],[-.6,.8,"r(e₂)",1]],{cercle:1}),R`$e_2$ tourne aussi : $(-\sin\theta,\cos\theta)$. C'est la colonne $2$.`],
    [R`R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}`,R`Le signe moins est en haut à droite.`]]},
R28:{q:R`$\C$ est vu comme $\R$-espace de base $(1,i)$. Quelle est la matrice de $z\mapsto(a+ib)z$ ?`, h:R`Calcule les images de $1$ et de $i$.`,
 g:[[R`u(1)=a+ib`,R`Colonne $1$ : $(a,b)$.`],
    [R`u(i)=ai+bi^2=-b+ai`,R`Colonne $2$ : $(-b,a)$, car $i^2=-1$.`],
    [R`\begin{pmatrix}a&-b\\b&a\end{pmatrix}`,R`La partie réelle va sur la ligne $1$, la partie imaginaire sur la ligne $2$.`]]},
R29:{q:R`Quelle est la matrice de $P\mapsto P'$ sur $\K_3[X]$ dans la base $(1,X,X^2,X^3)$ ?`, h:R`Dérive chaque vecteur de base.`,
 g:[[R`u(1)=0,\quad u(X)=1`,R`Colonne $1$ nulle ; colonne $2$ : un $1$ devant $1$.`],
    [R`u(X^2)=2X,\quad u(X^3)=3X^2`,R`Le coefficient se place devant $X$, puis devant $X^2$.`],
    [R`\begin{pmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\\0&0&0&0\end{pmatrix}`,R`Dernière ligne nulle : une dérivée ici n'a jamais de terme en $X^3$.`]]},
R30:{q:R`Donne la matrice de $P\mapsto XP'+P(1)$ sur $\R_2[X]$ dans $(1,X,X^2)$.`, h:R`$P(1)$ est un nombre : un polynôme constant.`,
 g:[[R`u(1)=X\times0+1=1`,R`Colonne $(1,0,0)$.`],
    [R`u(X)=X\times1+1=X+1`,R`Colonne $(1,1,0)$.`],
    [R`u(X^2)=X\times2X+1=2X^2+1`,R`Colonne $(1,0,2)$.`],
    [R`\begin{pmatrix}1&1&1\\0&1&0\\0&0&2\end{pmatrix}`,R`On range les constantes sur la ligne $1$.`]]},
R31:{q:R`$u(P)=(2X+1)P+(1-X^2)P'$ sur $\R_2[X]$. Donne sa matrice dans $(1,X,X^2)$.`, h:R`Calcule $u(1)$, $u(X)$, $u(X^2)$ ; les termes en $X^3$ se compensent.`,
 g:[[R`u(1)=2X+1`,R`Ici $P'=0$. Colonne $(1,2,0)$.`],
    [R`u(X)=(2X^2+X)+(1-X^2)=X^2+X+1`,R`Colonne $(1,1,1)$.`],
    [R`u(X^2)=(2X^3+X^2)+(2X-2X^3)=X^2+2X`,R`Les $X^3$ s'annulent : on reste dans $\R_2[X]$. Colonne $(0,2,1)$.`],
    [R`\begin{pmatrix}1&1&0\\2&1&2\\0&1&1\end{pmatrix}`,R`Ligne $1$ : constantes ; ligne $2$ : $X$ ; ligne $3$ : $X^2$.`]]},
R41:{q:R`Quelle est l'application canoniquement associée à $\begin{pmatrix}0&1&2\\3&4&5\end{pmatrix}$ ?`, h:R`Multiplie par $(x,y,z)$.`,
 g:[[R`\begin{pmatrix}0&1&2\\3&4&5\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}y+2z\\3x+4y+5z\end{pmatrix}`,R`Chaque ligne de la matrice donne une composante.`],
    [R`(x,y,z)\mapsto(y+2z,\;3x+4y+5z)`,R`Elle va de $\R^3$ dans $\R^2$.`]]},
R42:{q:R`$A=\begin{pmatrix}1&0\\1&1\\-1&1\end{pmatrix}$, $\mathcal B=\big((0,1),(1,0)\big)$, $\mathcal C=\big((1,1,1),(1,1,0),(1,0,0)\big)$. Calcule $\operatorname{Mat}_{\mathcal B,\mathcal C}(u_A)$.`, h:R`Applique $A$ aux vecteurs de $\mathcal B$, puis décompose dans $\mathcal C$.`,
 g:[[R`u_A(0,1)=(0,1,1)`,R`C'est la colonne $2$ de $A$, car $(0,1)$ est le second vecteur canonique.`],
    [R`(0,1,1)=1\,(1,1,1)+0\,(1,1,0)-1\,(1,0,0)`,R`On règle la troisième composante avec le premier vecteur, puis les autres.`],
    [R`u_A(1,0)=(1,1,-1)`,R`C'est la colonne $1$ de $A$.`],
    [R`(1,1,-1)=-1\,(1,1,1)+2\,(1,1,0)+0\,(1,0,0)`,R`Même méthode.`],
    [R`\begin{pmatrix}1&-1\\0&2\\-1&0\end{pmatrix}`,R`Les coordonnées en colonnes, dans l'ordre de $\mathcal B$. Ce n'est plus $A$.`]]},
R49:{q:R`Écris sous forme matricielle : $y_1=-2x_1+5x_2+2x_3-7x_4$, $y_2=4x_1+2x_2-3x_3+3x_4$, $y_3=7x_1-3x_2+9x_3$.`, h:R`Une ligne par $y_i$, une colonne par $x_j$.`,
 g:[[R`(-2,\;5,\;2,\;-7)`,R`Ligne $1$ : les coefficients de $y_1$.`],
    [R`(4,\;2,\;-3,\;3),\quad(7,\;-3,\;9,\;0)`,R`Lignes $2$ et $3$. $x_4$ n'apparaît pas dans $y_3$ : on met $0$.`],
    [R`Y=\begin{pmatrix}-2&5&2&-7\\4&2&-3&3\\7&-3&9&0\end{pmatrix}X`,R`Matrice $(3,4)$.`]]},
R50:{q:R`Quelles sont les matrices de l'identité de $\R^n$ et de l'application nulle de $\R^p$ dans $\R^n$ ?`, h:R`Quelle matrice laisse $X$ inchangé ?`,
 g:[[R`I_nX=X`,R`La matrice de l'identité est $I_n$.`],
    [R`0_{n,p}X=0`,R`La matrice de l'application nulle est $0_{n,p}$.`]]},
R51:{q:R`Donne la matrice de $u:\R^3\to\R^4$ : $y_1=2x_1+x_2-x_3$, $y_2=-x_1-4x_2$, $y_3=5x_1+x_2+x_3$, $y_4=3x_2+2x_3$.`, h:R`Images des trois vecteurs canoniques.`,
 g:[[R`u(e_1)=(2,-1,5,0)`,R`Les coefficients de $x_1$.`],
    [R`u(e_2)=(1,-4,1,3)`,R`Les coefficients de $x_2$.`],
    [R`u(e_3)=(-1,0,1,2)`,R`Les coefficients de $x_3$.`],
    [R`\begin{pmatrix}2&1&-1\\-1&-4&0\\5&1&1\\0&3&2\end{pmatrix}`,R`On accole les trois colonnes.`]]},
R52:{q:R`Quelle est la matrice de la réflexion d'axe $(Oy)$ ?`, h:R`Qu'arrive-t-il à $x$ ?`,
 g:[[R`(x,y)\mapsto(-x,y)`,R`L'abscisse change de signe, l'ordonnée reste.`],
    [R`u(e_1)=-e_1,\quad u(e_2)=e_2`,R`Images des vecteurs de base.`],
    [R`\begin{pmatrix}-1&0\\0&1\end{pmatrix}`,R`En colonnes.`]]},
R53:{q:R`Quelle est la matrice de la réflexion d'axe $(Ox)$ ?`, h:R`Qu'arrive-t-il à $y$ ?`,
 g:[[R`(x,y)\mapsto(x,-y)`,R`Cette fois l'ordonnée change de signe.`],
    [R`\begin{pmatrix}1&0\\0&-1\end{pmatrix}`,R`$e_1$ est fixe, $e_2$ devient $-e_2$.`]]},
R54:{q:R`Quelle est la matrice de la réflexion par rapport à la droite $y=x$ ?`, h:R`Elle échange les deux coordonnées.`,
 g:[[R`(x,y)\mapsto(y,x)`,R`Le symétrique échange abscisse et ordonnée.`],
    [R`u(e_1)=e_2,\quad u(e_2)=e_1`,R`Les vecteurs de base sont échangés.`],
    [R`\begin{pmatrix}0&1\\1&0\end{pmatrix}`,R`En colonnes.`]]},
R55:{q:R`Quelle est la matrice de l'homothétie du plan de rapport $\lambda$ ?`, h:R`Chaque coordonnée est multipliée par $\lambda$.`,
 g:[[R`(x,y)\mapsto(\lambda x,\lambda y)`,R`Le vecteur reste sur la même droite.`],
    [R`\begin{pmatrix}\lambda&0\\0&\lambda\end{pmatrix}`,R`C'est $\lambda I_2$.`]]},
R57:{q:R`Retrouve la matrice de la rotation d'angle $\theta$ à partir d'un point $(x,y)=(r\cos\alpha,r\sin\alpha)$.`, h:R`L'image a l'angle $\alpha+\theta$.`,
 g:[[R`x=r\cos\alpha,\quad y=r\sin\alpha`,R`Coordonnées polaires du point de départ.`],
    [R`x'=r\cos(\alpha+\theta),\quad y'=r\sin(\alpha+\theta)`,R`La rotation garde la distance $r$ et ajoute $\theta$ à l'angle.`],
    [R`x'=r\cos\alpha\cos\theta-r\sin\alpha\sin\theta`,R`Formule du cosinus d'une somme.`],
    [R`y'=r\cos\alpha\sin\theta+r\sin\alpha\cos\theta`,R`Formule du sinus d'une somme.`],
    [R`x'=\z{x}\cos\theta-\z{y}\sin\theta,\quad y'=\z{x}\sin\theta+\z{y}\cos\theta`,R`On reconnaît $x=r\cos\alpha$ et $y=r\sin\alpha$.`],
    [R`\begin{pmatrix}x'\\y'\end{pmatrix}=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}`,R`On range les coefficients de $x$ et de $y$.`]]},
R58:{q:R`Quelle est la matrice de la projection orthogonale du plan sur $(Ox)$ ?`, h:R`Que deviennent $e_1$ et $e_2$ ?`,
 g:[[R`(x,y)\mapsto(x,0)`,R`On efface l'ordonnée.`],
    [R`\begin{pmatrix}1&0\\0&0\end{pmatrix}`,R`$e_1$ est fixe, $e_2$ est envoyé sur $0$.`]]},
R59:{q:R`Quelle est la matrice de la projection orthogonale de l'espace sur le plan $(Oxy)$ ?`, h:R`Quelle coordonnée disparaît ?`,
 g:[[R`(x,y,z)\mapsto(x,y,0)`,R`On efface la hauteur.`],
    [R`\begin{pmatrix}1&0&0\\0&1&0\\0&0&0\end{pmatrix}`,R`$e_1,e_2$ sont fixes, $e_3$ va sur $0$.`]]},
R60:{q:R`Quelles sont les matrices des projections orthogonales sur $(Oxz)$ et sur $(Oyz)$ ?`, h:R`La coordonnée absente du nom du plan devient nulle.`,
 g:[[R`(x,y,z)\mapsto(x,0,z):\quad\begin{pmatrix}1&0&0\\0&0&0\\0&0&1\end{pmatrix}`,R`Sur $(Oxz)$, on efface $y$.`],
    [R`(x,y,z)\mapsto(0,y,z):\quad\begin{pmatrix}0&0&0\\0&1&0\\0&0&1\end{pmatrix}`,R`Sur $(Oyz)$, on efface $x$.`]]},
R61:{q:R`Quelle est la matrice de la réflexion par rapport au plan $(Oxy)$ ?`, h:R`Seule la hauteur change.`,
 g:[[R`(x,y,z)\mapsto(x,y,-z)`,R`La cote change de signe.`],
    [R`\begin{pmatrix}1&0&0\\0&1&0\\0&0&-1\end{pmatrix}`,R`$e_3$ devient $-e_3$.`]]},
R62:{q:R`Quelles sont les matrices des réflexions par rapport aux plans $(Oxz)$ et $(Oyz)$ ?`, h:R`La coordonnée absente du nom change de signe.`,
 g:[[R`(Oxz):\quad\begin{pmatrix}1&0&0\\0&-1&0\\0&0&1\end{pmatrix}`,R`$y$ devient $-y$.`],
    [R`(Oyz):\quad\begin{pmatrix}-1&0&0\\0&1&0\\0&0&1\end{pmatrix}`,R`$x$ devient $-x$.`]]}
});

METHODES({
R8:{ex:["R2","R4"], h:R`Décompose chaque vecteur dans la base.`, t:R`Pour écrire la matrice d'une famille : décompose chaque vecteur dans la base, puis range les coordonnées en colonnes. Le piège est de les ranger en lignes.`},
R14:{ex:["R19","R20","R31","R42"], h:R`Images de la base de départ, coordonnées dans la base d'arrivée.`, t:R`Calcule l'image de chaque vecteur de la base de départ, décompose-la dans la base d'arrivée, range en colonnes. Si l'arrivée n'est pas en base canonique, il faut résoudre : écrire l'image elle-même serait faux.`}
});
