// ---- Partie VIII ----
COURS({
R249:{h:R`On remplace $X$ par $M$. Que devient le terme constant $a_0$ ?`,t:R`C'est la même idée que l'évaluation en un nombre, avec une matrice carrée. $M^k$ est un produit de matrices, et tout reste une matrice de même taille. « Carrée » est obligatoire : sinon $M\times M$ n'existe pas.`,
v:[{v:fa(["P=X^2-3X+\\z2","M=\\begin{pmatrix}1&1\\\\0&2\\end{pmatrix}"]),t:R`On veut $P(M)$.`},
{v:fa([ok("M^2-3M+2\\,\\z{I_2}")]),t:R`$X^2$ devient $M^2$, $X$ devient $M$, et le $2$ devient $2I_2$.`},
{v:fa([ok("\\begin{pmatrix}1&3\\\\0&4\\end{pmatrix}"),"-",ok("\\begin{pmatrix}3&3\\\\0&6\\end{pmatrix}"),"+",ok("\\begin{pmatrix}2&0\\\\0&2\\end{pmatrix}")]),t:R`On calcule chaque morceau.`},
{v:fa([ok("\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}")]),t:R`Ici, on trouve la matrice nulle : $P(M)=0$. On dira que $P$ est un polynôme annulateur de $M$.`}]},
R249e:{t:R`On ne peut pas additionner une matrice et un nombre. Le terme constant est en fait $a_0X^0$, et $M^0=I_n$ : il devient donc $a_0I_n$. Oublier cette matrice identité est l'erreur la plus fréquente.`},
R250:{h:R`Que doit valoir $\Pi(M)$ ?`,t:R`Un polynôme annulateur est une relation entre les puissances de $M$. Si $X^2-3X+2$ annule $M$, alors $M^2=3M-2I_n$ : dès que $M^2$ apparaît, on peut le remplacer par quelque chose de plus simple. C'est ce qui permet de calculer l'inverse et les puissances.`},
R250e:{t:R`On réserve le mot « racine » aux nombres. D'ailleurs, les règles changent : avec des nombres, $X^2-1$ a au plus deux racines, alors qu'il y a une infinité de matrices $M$ telles que $M^2=I_2$.`},
R253:{h:R`(i) Quel est le degré du reste dans la division par $\Pi$ ? (ii) Comment isoler $I_n$ ?`,p:R`Pour (i), divise $P$ par $\Pi$ et évalue en $M$. Pour (ii), isole $a_0I_n$.`,
g:[
[R`\Pi(M)=0,\quad\deg(\Pi)=d`,R`On part d'un polynôme annulateur de $M$.`],
[R`P=\Pi Q+R,\quad\deg(R)\leqslant d-1`,R`**(i)** Pour un polynôme $P$ quelconque, on fait la division euclidienne par $\Pi$.`],
[R`P(M)=\z{\Pi(M)}\,Q(M)+R(M)=R(M)`,R`On évalue en $M$ : le premier terme disparaît.`],
[R`R(M)=r_0I_n+r_1M+\dots+r_{d-1}M^{d-1}`,R`Il ne reste que les petites puissances. Même $M^{1000}$ s'écrit donc avec $I_n,M,\dots,M^{d-1}$.`],
[R`a_dM^d+\dots+a_1M=-a_0I_n`,R`**(ii)** On écrit $\Pi(M)=0$ et on isole le terme avec $I_n$.`],
[R`M\times\z{(a_dM^{d-1}+\dots+a_1I_n)}=-a_0I_n`,R`Tous les termes de gauche contiennent $M$ : on le met en facteur.`],
[R`M^{-1}=-\frac1{a_0}\bigl(a_dM^{d-1}+\dots+a_1I_n\bigr)`,R`Comme $a_0\neq0$, on divise. $M$ fois quelque chose donne $I_n$ : $M$ est inversible, et on a même la formule de son inverse.`]]},
R257e:{t:R`Un **corps** est un ensemble où l'on peut additionner, multiplier et diviser par tout élément non nul. $\mathbb F_p$, les entiers modulo un nombre premier $p$, en est un, avec seulement $p$ éléments. Tout ce qui a été prouvé avec seulement ces règles reste vrai. Ce qui change, c'est ce qui utilisait le fait que $\R$ et $\C$ sont **infinis**, ou qu'un entier non nul reste non nul.`},
R259e:{t:R`Tout vient de ce que, modulo $p$, le nombre $p$ vaut $0$. Quand on dérive $X^p$, le $p$ qui descend devant annule tout : $(X^3)'=3X^2=0$ dans $\mathbb F_3[X]$. Et dans Taylor, on divise par $k!$ : dès que $k\geqslant p$, $k!$ contient le facteur $p$, donc on diviserait par $0$.`},
R261e:{t:R`Sur $\R$, une égalité de fonctions donne une égalité de polynômes parce qu'il y a une infinité de points. Sur $\mathbb F_p$, il n'y a que $p$ points : un polynôme de grand degré peut s'annuler partout sans être nul. Exemple dans $\mathbb F_2$ : $X^2-X$ vaut $0$ en $0$ et en $1$, donc partout, mais ce n'est pas le polynôme nul.`},
R262:{h:R`Il n'y a qu'un nombre fini de points à atteindre…`,p:"Utilise l'interpolation de Lagrange sur tous les éléments du corps.",
g:[
[R`\mathbb F_p=\{\overline0,\overline1,\dots,\overline{p-1}\}`,R`Il n'y a que $p$ éléments. Une fonction est donc une simple liste de $p$ valeurs.`],
[R`L_0,\dots,L_{p-1}`,R`On prend les polynômes de Lagrange de ces $p$ points. C'est possible, car le théorème d'interpolation est vrai sur tout corps.`],
[R`P=f(\overline0)L_0+\dots+f(\overline{p-1})L_{p-1}`,R`On fabrique le polynôme qui prend les bonnes valeurs.`],
[R`\forall x\in\mathbb F_p,\quad\widetilde P(x)=f(x)`,R`Il coïncide avec $f$ en ces $p$ points, c'est-à-dire **partout**. Sur $\R$, l'interpolation ne garantit rien entre les points ; ici, il n'y a pas d'« entre ».`]]}
});
EXEMPLES({
R249:{q:R`Soit $P=X^2+3$ et $M\in\mathcal M_n(\K)$. Écrire $P(M)$.`,h:"Attention au $3$.",t:R`$X^2$ devient $M^2$, et $3=3X^0$ devient $3M^0=3I_n$. On n'écrit jamais $M^2+3$.`},
R251:{q:R`Montrer que $X^3-2X^2-1$ annule $M=\begin{pmatrix}1&1&1\\1&1&0\\0&1&0\end{pmatrix}$.`,h:R`Calcule $M^2$, puis $M^3=M^2\times M$.`,
g:[
[R`M^2=\begin{pmatrix}2&3&1\\2&2&1\\1&1&0\end{pmatrix}`,R`On multiplie ligne par colonne. Par exemple, première ligne, première colonne : $1\times1+1\times1+1\times0=2$.`],
[R`M^3=M^2\times M=\begin{pmatrix}5&6&2\\4&5&2\\2&2&1\end{pmatrix}`,R`On remultiplie par $M$. Première case : $2\times1+3\times1+1\times0=5$.`],
[R`2M^2=\begin{pmatrix}4&6&2\\4&4&2\\2&2&0\end{pmatrix}`,R`On double $M^2$.`],
[R`M^3-2M^2=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}=I_3`,R`On soustrait case par case. Donc $M^3-2M^2-I_3=0$ : le $-1$ du polynôme est bien devenu $-I_3$.`]]},
R252:{q:R`Montrer que $X^2-\operatorname{tr}(M)X+\det(M)$ annule toute matrice $M\in\mathcal M_2(\C)$.`,h:R`Pose $M=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ et calcule les deux côtés de $M^2=\operatorname{tr}(M)M-\det(M)I_2$.`,t:R`On calcule séparément $M^2$ et $(a+d)M-(ad-bc)I_2$, puis on compare les quatre cases. Par exemple, en haut à gauche : $(a+d)a-(ad-bc)=a^2+bc$, qui est bien la case de $M^2$. À retenir : pour une matrice $2\times2$, on a toujours un polynôme annulateur, sans rien chercher. Pour $\begin{pmatrix}1&3\\2&5\end{pmatrix}$ : trace $6$, déterminant $5-6=-1$.`},
R254:{q:R`Sachant que $M^3-2M^2-I_3=0$, montrer que $M$ est inversible et exprimer $M^{-1}$.`,h:R`Isole $I_3$, puis mets $M$ en facteur.`,
g:[
[R`M^3-2M^2=I_3`,R`On isole l'identité.`],
[R`M\,(M^2-2M)=I_3`,R`On met $M$ en facteur.`],
[R`M^{-1}=M^2-2M`,R`$M$ fois cette matrice donne l'identité : c'est son inverse. On n'a pas résolu de système.`],
[R`\begin{pmatrix}2&3&1\\2&2&1\\1&1&0\end{pmatrix}-\begin{pmatrix}2&2&2\\2&2&0\\0&2&0\end{pmatrix}=\begin{pmatrix}0&1&-1\\0&0&1\\1&-1&0\end{pmatrix}`,R`On calcule avec la matrice $M^2$ déjà trouvée.`]]},
R256:{q:R`Calculer $M^k$ pour $M=\begin{pmatrix}1&1&1\\1&0&0\\1&0&0\end{pmatrix}$ et $k\in\N^*$.`,h:R`$M^3=M^2+2M$. Divise $X^k$ par $X^3-X^2-2X$.`,
g:[
[R`\Pi=X^3-X^2-2X=X(X+1)(X-2)`,R`On calcule $M^2$ et $M^3$, et on remarque que $M^3=M^2+2M$. $\Pi$ annule $M$, et ses racines sont $0$, $-1$ et $2$.`],
[R`X^k=\Pi Q+aX^2+bX+c`,R`On divise $X^k$ par $\Pi$ : le reste est de degré au plus $2$.`],
[R`0=c,\quad(-1)^k=a-b+c,\quad2^k=4a+2b+c`,R`On évalue en les trois racines : $\Pi$ disparaît à chaque fois. Trois équations, trois inconnues.`],
[R`a-b=(-1)^k,\quad2a+b=2^{k-1}`,R`$c=0$, et on divise la dernière équation par $2$.`],
[R`a=\frac{2^{k-1}+(-1)^k}3,\quad b=a-(-1)^k=\frac{2^{k-1}-2(-1)^k}3`,R`On additionne les deux équations pour trouver $3a$, puis on en déduit $b$.`],
[R`M^k=\z{\Pi(M)}Q(M)+aM^2+bM=aM^2+bM`,R`On évalue en $M$ : le premier terme est nul.`],
[R`3a+b,\qquad a+b,\qquad a`,R`On additionne $aM^2$ et $bM$ case par case. En haut à gauche : $3a+b$. Le reste de la première ligne et de la première colonne : $a+b$. Les quatre autres : $a$. Vérification avec $k=1$ : $a=0$ et $b=1$, on retrouve $M$.`]]},
R258:{q:R`Calculer $(X+\overline1)^2$ et $(X+\overline1)^3$ dans $\mathbb F_3[X]$.`,h:R`Développe normalement, puis remplace $3$ par $0$.`,
g:[
[R`(X+\overline1)^2=X^2+\overline2X+\overline1`,R`On développe comme d'habitude.`],
[R`=X^2-X+\overline1`,R`Modulo $3$, $\overline2=\overline{-1}$, car $2-(-1)=3$.`],
[R`(X+\overline1)^3=X^3+\overline3X^2+\overline3X+\overline1`,R`Formule du binôme.`],
[R`=X^3+\overline1`,R`$\overline3=\overline0$ : les termes du milieu disparaissent. Dans $\mathbb F_3[X]$, « le cube d'une somme est la somme des cubes » !`]]},
R260:{q:R`Factoriser $X^p-X$ dans $\mathbb F_p[X]$, avec $p$ premier.`,h:"Pense au petit théorème de Fermat.",
g:[
[R`\forall x\in\mathbb F_p,\quad x^p=x`,R`C'est le petit théorème de Fermat.`],
[R`x^p-x=0`,R`Tous les éléments de $\mathbb F_p$ sont donc racines. Il y en a $p$, tous différents.`],
[R`\deg(X^p-X)=p`,R`Autant de racines que le degré : on les a toutes, et le polynôme est scindé.`],
[R`X^p-X=\prod_{x\in\mathbb F_p}(X-x)`,R`Il est unitaire, donc pas de coefficient devant.`],
[R`x^p-x+1=0+1=\overline1\neq\overline0`,R`Et $X^p-X+1$ vaut $\overline1$ partout : il n'a aucune racine dans $\mathbb F_p$.`]]}
});
METHODES({R255:{ex:["R256"],h:"Division euclidienne, racines, puis évaluation en $M$.",t:R`On remplace un calcul impossible (multiplier $M$ par elle-même $k$ fois, avec $k$ inconnu) par un petit système. Si $\Pi$ est de degré $2$, avec deux racines distinctes $r_1$ et $r_2$, on n'a que deux inconnues : $r_1^k=ar_1+b$ et $r_2^k=ar_2+b$, puis $M^k=aM+bI_n$. Si $\Pi$ a une racine double, il manque une équation : on dérive, comme en partie V.`}});
// Sous l'énoncé, on explique l'énoncé (la preuve a sa propre explication)
COURS({
R253:{t:R`Un polynôme annulateur donne deux renseignements. **(i)** Toutes les puissances de $M$, même $M^{100}$, s'écrivent avec seulement $I_n,M,\dots,M^{d-1}$. Si $M^2=3M-2I_n$, alors tout s'écrit $aM+bI_n$.<p>**(ii)** Si le terme constant n'est pas nul, $M$ est inversible. Ici : $M^2-3M=-2I_n$, donc $M\times\frac{3I_n-M}2=I_n$. Si le terme constant est nul, on ne peut rien conclure : il ne faut pas dire que $M$ n'est pas inversible.`},
R262:{t:R`Sur $\R$, beaucoup de fonctions ne sont pas polynomiales, comme $\exp$ ou $\sin$. Sur $\mathbb F_p$, elles le sont **toutes**, parce qu'il n'y a que $p$ points : une fonction est juste une liste de $p$ valeurs, et on peut toujours faire passer un polynôme par $p$ points.<p>Exemple dans $\mathbb F_2$ : la fonction qui échange $\overline0$ et $\overline1$ est donnée par $X+\overline1$.`}
});
