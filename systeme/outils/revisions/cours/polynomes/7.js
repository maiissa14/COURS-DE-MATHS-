// ---- Partie VII ----
COURS({
R217:{h:"Un quotient de deux polynômes. Quelle condition sur le dénominateur ?",t:R`Une fonction rationnelle est un quotient de deux fonctions polynomiales, comme $\frac{x^2+1}{x-3}$. Il faut enlever les points où le dénominateur s'annule : ici, $3$. C'est l'équivalent, pour les polynômes, des fractions pour les entiers.`},
R217e:{t:R`Si $Q$ était le polynôme nul, on diviserait par $0$ partout, et $A$ serait vide. Comme $A$ contient au moins un point où $\widetilde Q(x)\neq0$, $Q$ n'est pas nul.`},
R218:{h:R`Comme $\frac68=\frac34$ : que veut dire « simplifiée » pour des polynômes ?`,t:R`La **fraction** est une écriture avec $X$, la **fonction** est ce qu'on calcule avec un nombre $x$ : même différence qu'entre polynôme et fonction polynomiale.<p>« Forme irréductible » veut dire qu'on a tout simplifié : il ne reste aucun facteur commun en haut et en bas. Par exemple, $\frac{X^2-1}{X-1}$ se simplifie en $\frac{X+1}1$. On demande aussi un dénominateur unitaire, pour qu'il n'y ait qu'une seule écriture.`},
R219:{h:"Numérateur ou dénominateur : lequel donne les zéros, lequel donne les pôles ?",
t:R`Un zéro annule le haut : la fonction vaut $0$. Un pôle annule le bas : la fonction part à l'infini. Il faut d'abord simplifier, sinon on se trompe : $\frac{X^2-1}{X-1}$ n'a pas de pôle en $1$.`,
v:[{v:cb([[x=>(x+1)/(x-1)]],[[-1,0,"zéro"]],{x:[-4,4],y:[-5,5]}),t:R`$f=\dfrac{X+1}{X-1}$. Zéro en $-1$ : la courbe coupe l'axe. Pôle simple en $1$ : elle part à l'infini, dans des sens opposés de chaque côté.`},{v:cb([[x=>1/(x-1)**2]],[],{x:[-2,4],y:[-1,7]}),t:R`$f=\dfrac1{(X-1)^2}$. Pôle **double** en $1$ : elle part à l'infini du même côté.`}]},
R222e:{t:R`Un polynôme $P$ s'écrit $\frac P1$, comme un entier $5$ s'écrit $\frac51$. Les polynômes sont donc des fractions particulières, sans pôle.`},
R224:{h:R`$\frac{17}5=3+\frac25$ : comment obtient-on le $3$ et le $2$ ?`,p:R`Multiplie par $Q(x)$ : quelle égalité de polynômes apparaît ?`,
t:R`C'est la division euclidienne, écrite autrement. Pour les nombres : $17=5\times3+2$ devient $\frac{17}5=3+\frac25$. Pour les polynômes : $P=EQ+R$ devient $\frac PQ=E+\frac RQ$. On a séparé une partie polynomiale $E$ et une « petite » fraction, dont le haut est de degré plus petit que le bas.`,
g:[
[R`\frac{P(x)}{Q(x)}=E(x)+\frac{R(x)}{Q(x)}`,R`On suppose qu'un couple $(E,R)$ convient, et on cherche qui il est.`],
[R`P(x)=E(x)Q(x)+R(x)`,R`On multiplie par $Q(x)$, partout où il n'est pas nul.`],
[R`P=EQ+R`,R`$Q$ n'a qu'un nombre fini de racines, donc l'égalité est vraie pour une infinité de $x$. Elle devient une égalité de polynômes.`],
[R`\deg(R)<\deg(Q)`,R`Avec cette condition, $(E,R)$ est le quotient et le reste de la division de $P$ par $Q$. Il n'y en a qu'un, et il convient : existence et unicité d'un coup.`]]},
R226:{h:"Compare les degrés du haut et du bas.",p:R`Écris $P=EQ+R$ et compare $\deg(EQ)$ et $\deg(R)$.`,
g:[
[R`\deg(P)<\deg(Q)\implies P=0\times Q+P`,R`Si le haut est plus petit que le bas, cette écriture est déjà la division : quotient $0$, reste $P$. Donc $E=0$.`],
[R`\deg(P)\geqslant\deg(Q)\implies E\neq0`,R`Sinon, $E$ ne peut pas être nul : on aurait $P=R$, de degré trop petit.`],
[R`\deg(EQ)\geqslant\deg(Q)>\deg(R)`,R`$EQ$ est donc strictement plus grand que $R$.`],
[R`\deg(P)=\deg(EQ+R)=\deg(EQ)`,R`Degrés différents : le degré de la somme est le plus grand des deux (théorème~\ref{e:R36}).`],
[R`\deg(E)=\deg(P)-\deg(Q)`,R`On développe $\deg(EQ)=\deg(E)+\deg(Q)$. Réflexe à prendre : regarder les degrés **avant** de se lancer. Si $\deg(P)<\deg(Q)$, il n'y a pas de division à faire.`]]},
R227:{h:R`Une partie entière, plus un terme par racine de $Q$. Comment trouver les $\lambda_k$ ?`,p:R`Écris le reste $R$ avec les polynômes de Lagrange aux racines de $Q$.`,
t:R`On sait additionner des fractions : $\frac2{x-1}-\frac1{x+2}=\frac{x+5}{(x-1)(x+2)}$. Ce théorème fait le chemin **inverse** : il part de la grosse fraction et retrouve les petites. C'est utile parce que les petites sont faciles à primitiver et à dériver.`,
g:[
[R`\frac PQ=E+\frac RQ,\quad\deg(R)<\deg(Q)=r`,R`On commence par la division euclidienne. Il reste à découper $\frac RQ$.`],
[R`R=\sum_{k=1}^{r}R(\alpha_k)\,L_k`,R`$R$ est de degré au plus $r-1$ : on l'écrit avec les polynômes de Lagrange aux $r$ racines de $Q$ (théorème~\ref{e:R113}).`],
[R`\frac{R(x)}{Q(x)}=\sum_{k=1}^{r}R(\alpha_k)\,\z{\frac{L_k(x)}{Q(x)}}`,R`On divise par $Q$. Il suffit de comprendre chaque quotient $\frac{L_k}Q$.`],
[R`L_k=\gamma_k\prod_{j\neq k}(X-\alpha_j),\quad Q=\mu\,(X-\alpha_k)\prod_{j\neq k}(X-\alpha_j)`,R`$L_k$ contient tous les facteurs sauf $X-\alpha_k$, et $Q$ les contient tous. $\gamma_k$ et $\mu$ sont des nombres.`],
[R`\frac{L_k(x)}{Q(x)}=\frac{\gamma_k}{\mu\,(x-\alpha_k)}`,R`Tout se simplifie, sauf le facteur manquant. C'est ce qui fait apparaître $\frac1{x-\alpha_k}$.`],
[R`\lambda_k=\frac{R(\alpha_k)\,\gamma_k}\mu`,R`On rassemble les nombres : la forme annoncée est obtenue. Il reste à trouver une formule simple pour $\lambda_k$.`],
[R`P(\alpha_k)=E(\alpha_k)\z{Q(\alpha_k)}+R(\alpha_k)=R(\alpha_k)`,R`$\alpha_k$ est racine de $Q$ : on peut remplacer $R(\alpha_k)$ par $P(\alpha_k)$.`],
[R`Q'(\alpha_k)=\mu\prod_{j\neq k}(\alpha_k-\alpha_j)=\frac\mu{\gamma_k}`,R`En dérivant le produit, on obtient une somme où chaque terme a perdu un facteur. En $\alpha_k$, seul survit celui qui a perdu $X-\alpha_k$.`],
[R`\lambda_k=\frac{P(\alpha_k)}{Q'(\alpha_k)}`,R`On remplace dans la formule de $\lambda_k$.`]]},
R228:{h:"Quel nom donne-t-on à cette écriture, et à ces fractions ?",t:R`C'est surtout du vocabulaire. Un **élément simple** est un petit morceau $\frac{\lambda_k}{x-\alpha_k}$. « À pôles simples » veut dire que toutes les racines du dénominateur sont simples : aucun carré, aucun cube. C'est le cas le plus facile, et le seul où on a une formule toute prête.`},
R229:{h:R`Cache le facteur $X-\alpha_k$ dans $Q$, puis remplace.`,p:R`Dérive $Q=(X-\alpha_k)Q_k$ et évalue en $\alpha_k$.`,
t:R`En pratique, c'est la « méthode du cache ». Pour trouver le coefficient de $\frac1{x-1}$ dans $\frac{x+5}{(x-1)(x+2)}$ : on cache $(x-1)$ avec le doigt, et on remplace $x$ par $1$ dans ce qui reste. On trouve $\frac63=2$.`,
g:[
[R`Q=(X-\alpha_k)Q_k`,R`On sort le facteur $X-\alpha_k$. $Q_k$ est le reste du dénominateur.`],
[R`Q'=1\times Q_k+(X-\alpha_k)Q_k'`,R`On dérive le produit.`],
[R`Q'(\alpha_k)=Q_k(\alpha_k)+\z0`,R`En $\alpha_k$, le second terme s'annule.`],
[R`\lambda_k=\frac{P(\alpha_k)}{Q'(\alpha_k)}=\frac{P(\alpha_k)}{Q_k(\alpha_k)}`,R`On remplace dans la formule du théorème~\ref{e:R227}.`]]},
R236:{h:R`Le coefficient de $\frac1{x-\alpha_k}$ est un nombre que tu connais bien.`,p:R`Dérive la forme factorisée de $Q$, puis divise par $Q$.`,
g:[
[R`Q=\mu(X-\alpha_1)^{m_1}\cdots(X-\alpha_r)^{m_r}`,R`$Q$ est scindé : on part de sa forme factorisée.`],
[R`Q'=\mu\sum_{k=1}^{r}\z{m_k(X-\alpha_k)^{m_k-1}}\prod_{j\neq k}(X-\alpha_j)^{m_j}`,R`Pour dériver un produit, on dérive un seul facteur à la fois, et on additionne.`],
[R`\frac{m_k(x-\alpha_k)^{m_k-1}\prod_{j\neq k}(\dots)}{(x-\alpha_k)^{m_k}\prod_{j\neq k}(\dots)}=\frac{m_k}{x-\alpha_k}`,R`On divise chaque terme par $Q(x)$. Tous les autres facteurs se simplifient, et il reste un seul $x-\alpha_k$ en bas.`],
[R`\frac{Q'(x)}{Q(x)}=\sum_{k=1}^{r}\frac{m_k}{x-\alpha_k}`,R`On additionne. Les coefficients sont les multiplicités. Exemple : pour $Q=X^2(X-1)$, on a $\frac{Q'}Q=\frac2x+\frac1{x-1}$.`]]},
R237e:{t:R`Quand $(X-\alpha)^m$ est au dénominateur, un seul terme ne suffit pas : il en faut $m$, avec les puissances $1$ à $m$. Pour un pôle triple en $1$ : $\frac{\lambda_0}{(x-1)^3}+\frac{\lambda_1}{(x-1)^2}+\frac{\lambda_2}{x-1}$. $G$ désigne tout le reste : les morceaux des autres pôles, qui ne posent pas de problème en $\alpha$.<p>Au programme, la forme est toujours donnée. Ton travail est seulement de trouver les nombres.`},
R240e:{t:R`Sur $\R$, un facteur comme $x^2+x+1$ ne se coupe pas. Le morceau correspondant a alors un numérateur de degré au plus $1$ : $\frac{b_0+c_0x}{x^2+x+1}$, avec **deux** inconnues. La règle qui se cache derrière : le haut a toujours un degré plus petit que le bas.`},
R245:{h:R`Un pôle d'ordre $m$ donne combien de termes ?`,t:R`La double somme fait peur, mais elle dit seulement : « pour chaque pôle $\alpha_k$, écris un terme par puissance, de $1$ jusqu'à sa multiplicité $m_k$ ». Pour $Q=(X-2)^3(X+1)$ :\[E(x)+\frac{a}{x-2}+\frac b{(x-2)^2}+\frac c{(x-2)^3}+\frac d{x+1}\]Il y a autant d'inconnues que le degré de $Q$ : ici $3+1=4$.`},
R246:{h:R`Sur $\R$, il y a deux sortes de facteurs, donc deux sortes de morceaux.`,t:R`C'est le cas précédent, plus les facteurs de degré $2$ sans racine réelle. Pour ceux-là, le numérateur est de la forme $ax+b$, et on met encore un terme par puissance. Pour $Q=X(X^2+1)^2$ :\[E(x)+\frac ax+\frac{bx+c}{x^2+1}+\frac{dx+e}{(x^2+1)^2}\]On compte : $1+2+2=5$ inconnues, et $\deg(Q)=5$.`}
});
EXEMPLES({
R220:{q:R`Pourquoi $x\mapsto\dfrac{x^3+x^2-1}{(x-1)(x+2)}$ est-elle une fonction rationnelle ? Où est-elle définie ?`,h:"Quels nombres annulent le dénominateur ?",t:R`Le haut et le bas sont des polynômes : c'est la définition. Le dénominateur s'annule en $1$ et en $-2$, il faut donc les retirer. Le haut ne s'annule pas en ces points ($1$ et $-5$) : ce sont bien deux pôles.`},
R221:{q:R`Pourquoi $z\mapsto\dfrac1{z-i}$ est-elle une fonction rationnelle ?`,h:R`Quels sont $P$ et $Q$ ?`,t:R`$P=1$ et $Q=X-i$, deux polynômes de $\C[X]$. Le seul point interdit est $z=i$. C'est déjà un élément simple : il n'y a rien à décomposer.`},
R223:{q:R`Comment un couple $(P,Q)$ de polynômes, avec $Q\neq0$, définit-il une fonction rationnelle ?`,h:"Où a-t-on le droit de diviser ?",t:R`On prend tous les nombres sauf les racines de $Q$, et on divise. Comme $Q$ n'est pas nul, il n'a qu'un nombre fini de racines : on n'enlève que quelques points, et il reste une partie infinie de $\K$, comme le demande la définition.`},
R225:{q:R`Déterminer la partie entière de $x\mapsto\dfrac{x^5}{x^2+x+1}$.`,h:R`Pose la division euclidienne de $X^5$ par $X^2+X+1$.`,v:divi([0,0,0,0,0,1],[1,1,1])},
R232:{q:R`Décomposer en éléments simples $f:x\mapsto\dfrac{x^3-2x+7}{x^2+x-2}$.`,h:R`Le haut a un degré plus grand que le bas : commence par la partie entière.`,
v:[
{v:fa([ok("\\frac{x^3-2x+7}{x^2+x-2}")]),t:R`On compare les degrés : $3\geqslant2$, donc il y a une partie entière, de degré $3-2=1$.`},
{v:fa([ok("x-1"),"+",["\\frac{x+5}{(x-1)(x+2)}"]]),t:R`La division donne le quotient $X-1$ et le reste $X+5$. On factorise aussi le bas : $X^2+X-2=(X-1)(X+2)$, deux racines simples.`},
{v:fa(["x-1","+",ok("\\frac{\\lambda_1}{x-1}"),"+",ok("\\frac{\\lambda_2}{x+2}")]),t:R`On écrit la forme : un terme par racine.`},
{v:fa([["\\frac{x^3-2x+7}{\\cancel{(x-1)}(x+2)}","on new"],"\\to",ok("\\lambda_1=\\frac63=2")]),t:R`Pour $\lambda_1$, on cache $x-1$ et on remplace $x$ par $1$ :\[\frac{1-2+7}{1+2}=\frac63=2\]`},
{v:fa([["\\frac{x^3-2x+7}{(x-1)\\cancel{(x+2)}}","on new"],"\\to",ok("\\lambda_2=\\frac{3}{-3}=-1")]),t:R`Pour $\lambda_2$, on cache $x+2$ et on remplace $x$ par $-2$ :\[\frac{-8+4+7}{-2-1}=\frac3{-3}=-1\]`},
{v:fa([ok("x-1+\\frac2{x-1}-\\frac1{x+2}")]),t:R`On vérifie en $x=0$ : à gauche, $\frac7{-2}=-3{,}5$. À droite, $-1-2-0{,}5=-3{,}5$. C'est bon. Ce petit test prend dix secondes et évite beaucoup d'erreurs.`}]},
R233:{q:R`Décomposer en éléments simples sur $\C$ la fonction $z\mapsto\dfrac1{z^3-1}$.`,h:R`Le dénominateur est développé : utilise $\lambda_k=\frac{P(\alpha_k)}{Q'(\alpha_k)}$.`,
g:[
[R`\deg(1)<\deg(X^3-1)`,R`Pas de partie entière.`],
[R`X^3-1=(X-1)(X-j)(X-\overline j)`,R`Trois racines simples : trois termes $\frac{\lambda_1}{z-1}+\frac{\lambda_2}{z-j}+\frac{\lambda_3}{z-\overline j}$.`],
[R`Q'=3X^2`,R`Le bas est écrit sous forme développée : il est très facile à dériver. C'est donc la formule avec $Q'$ qu'on choisit.`],
[R`\lambda_1=\frac1{3\times1^2}=\frac13`,R`On évalue en $1$.`],
[R`\lambda_2=\frac1{3j^2}=\frac{\z j}{3\z{j^3}}=\frac j3`,R`En $j$ : on multiplie en haut et en bas par $j$, car $j^3=1$ fait disparaître la puissance du dénominateur.`],
[R`\lambda_3=\frac{\overline j}3`,R`Même calcul avec $\overline j$. C'est aussi le conjugué de $\lambda_2$ : normal pour une fraction à coefficients réels.`]]},
R234:{q:R`Décomposer en éléments simples $x\mapsto\dfrac{x^2+2x+5}{x^2-3x+2}$.`,h:R`Même degré en haut et en bas : que vaut la partie entière ?`,
g:[
[R`X^2+2X+5=1\times(X^2-3X+2)+5X+3`,R`Mêmes degrés : le quotient est une constante, le rapport des coefficients dominants, $1$. Le reste est la différence : $2X-(-3X)=5X$ et $5-2=3$.`],
[R`X^2-3X+2=(X-1)(X-2)`,R`Deux nombres de somme $3$ et de produit $2$.`],
[R`f(x)=1+\frac{\lambda_1}{x-1}+\frac{\lambda_2}{x-2}`,R`On écrit la forme.`],
[R`\lambda_1=\frac{1+2+5}{1-2}=-8`,R`On cache $x-1$ et on remplace $x$ par $1$.`],
[R`\lambda_2=\frac{4+4+5}{2-1}=13`,R`On cache $x-2$ et on remplace $x$ par $2$.`],
[R`x=0:\quad\frac52=1+8-\frac{13}2`,R`Vérification en $0$ : $1+\frac{-8}{-1}+\frac{13}{-2}=9-6{,}5=2{,}5$. C'est bon.`]]},
R235:{q:R`$Q=\prod_{k=1}^{r}(X-\alpha_k)$, avec des racines distinctes. Décomposer $\dfrac{Q'}Q$.`,h:R`Applique la formule $\lambda_k=\frac{P(\alpha_k)}{Q'(\alpha_k)}$ avec $P=Q'$.`,t:R`Le haut est de degré $r-1$, le bas de degré $r$ : pas de partie entière. La formule donne $\lambda_k=\frac{Q'(\alpha_k)}{Q'(\alpha_k)}=1$ pour toutes les racines. On a le droit de simplifier, car $\alpha_k$ est racine simple, donc $Q'(\alpha_k)\neq0$.`},
R239:{q:R`Trouver $a,b,c,d$ tels que $\dfrac{x^2+2}{x(x-1)^3}=\dfrac ax+\dfrac b{x-1}+\dfrac c{(x-1)^2}+\dfrac d{(x-1)^3}$.`,h:R`$a$ et $d$ se trouvent avec la méthode du cache. Pour les deux autres, il faut d'autres idées.`,
g:[
[R`a=\frac{0+2}{(0-1)^3}=-2`,R`On multiplie par $x$, puis $x\to0$ : tous les autres termes disparaissent. On remplace dans $\frac{x^2+2}{(x-1)^3}$.`],
[R`d=\frac{1+2}1=3`,R`On multiplie par $(x-1)^3$, puis $x\to1$ : on remplace dans $\frac{x^2+2}x$. On trouve seulement le coefficient de la **plus haute** puissance.`],
[R`x\,f(x)\xrightarrow[x\to+\infty]{}0=a+b`,R`On multiplie par $x$ et on va à l'infini. À gauche, $\frac{x^3}{x^4}\to0$. À droite, $\frac{x}{x-1}\to1$, et les termes avec $c$ et $d$ tendent vers $0$.`],
[R`b=-a=2`,R`Troisième coefficient.`],
[R`x=-1:\quad\frac38=-a-\frac b2+\frac c4-\frac d8`,R`Il ne reste que $c$ : on évalue en un point facile, qui n'est pas un pôle.`],
[R`\frac38=2-1+\frac c4-\frac38`,R`On remplace $a=-2$, $b=2$ et $d=3$.`],
[R`\frac c4=\frac68-1=-\frac14\implies c=-1`,R`On isole $c$.`]]},
R242:{q:R`Trouver $a,b,c$ réels tels que $\dfrac{x+1}{x^3-1}=\dfrac a{x-1}+\dfrac{bx+c}{x^2+x+1}$.`,h:R`$a$ avec le cache, $b$ avec une limite, $c$ avec une valeur simple.`,
g:[
[R`a=\frac{1+1}{1+1+1}=\frac23`,R`On cache $x-1$ dans $\frac{x+1}{(x-1)(x^2+x+1)}$ et on remplace $x$ par $1$.`],
[R`x\,f(x)\xrightarrow[x\to+\infty]{}0=a+b`,R`On multiplie par $x$ et on va à l'infini. À droite : $\frac{ax}{x-1}\to a$ et $\frac{bx^2+cx}{x^2+x+1}\to b$.`],
[R`b=-\frac23`,R`On isole $b$.`],
[R`x=0:\quad\frac1{-1}=\frac a{-1}+\frac c1`,R`On évalue en $0$, qui n'est pas un pôle.`],
[R`c=a-1=-\frac13`,R`On isole $c$.`],
[R`f(x)=\frac13\Bigl(\frac2{x-1}-\frac{2x+1}{x^2+x+1}\Bigr)`,R`On met $\frac13$ en facteur. Le haut $2x+1$ est exactement la dérivée de $x^2+x+1$ : pratique pour trouver une primitive.`]]},
R244:{q:R`Trouver les coefficients de la décomposition sur $\R$ :\[\frac{x^2+x-1}{x(x-1)^2(x^2+1)}=\frac{a_0}x+\frac{b_0}{(x-1)^2}+\frac{b_1}{x-1}+\frac{c_0+d_0x}{x^2+1}\]`,h:R`Pour $x^2+1$, évalue en $i$.`,
g:[
[R`a_0=\frac{-1}{(-1)^2\times1}=-1`,R`On cache $x$ et on remplace $x$ par $0$.`],
[R`b_0=\frac{1+1-1}{1\times2}=\frac12`,R`On cache $(x-1)^2$ et on remplace $x$ par $1$.`],
[R`c_0+d_0\,\z i=\frac{i^2+i-1}{i(i-1)^2}`,R`On cache $x^2+1$ et on remplace $x$ par $i$, une de ses racines.`],
[R`i(i-1)^2=i(-1-2i+1)=i(-2i)=2`,R`On calcule le bas à part.`],
[R`c_0+d_0i=\frac{-2+i}2=-1+\frac12i`,R`Le haut vaut $-1+i-1=-2+i$.`],
[R`c_0=-1,\quad d_0=\frac12`,R`$c_0$ et $d_0$ sont **réels** : on identifie la partie réelle et la partie imaginaire. Une égalité, deux inconnues trouvées.`],
[R`0=a_0+b_1+d_0`,R`Dernière inconnue : on multiplie par $x$ et on va à l'infini. $\frac{b_0x}{(x-1)^2}\to0$ et $\frac{c_0x+d_0x^2}{x^2+1}\to d_0$.`],
[R`b_1=1-\frac12=\frac12`,R`On isole $b_1$.`]]},
R247:{q:R`Trouver une primitive sur $]-2,1[$ de $x\mapsto\dfrac{x^3-2x+7}{x^2+x-2}$.`,h:R`Décompose d'abord. Attention aux signes dans les logarithmes.`,
g:[
[R`f(x)=x-1+\frac2{x-1}-\frac1{x+2}`,R`On ne sait pas primitiver la grosse fraction directement. Décomposée, chaque morceau est facile.`],
[R`x-1\longrightarrow\frac{x^2}2-x`,R`La partie entière se primitive comme un polynôme.`],
[R`\frac2{x-1}\longrightarrow2\ln\lvert x-1\rvert,\qquad\frac1{x+2}\longrightarrow\ln\lvert x+2\rvert`,R`Une primitive de $\frac{u'}u$ est $\ln\lvert u\rvert$.`],
[R`-2<x<1:\quad\lvert x-1\rvert=\z{1-x},\quad\lvert x+2\rvert=x+2`,R`On enlève les valeurs absolues en regardant les signes sur l'intervalle : $x-1$ est négatif, $x+2$ est positif.`],
[R`F(x)=\frac{x^2}2-x+2\ln(1-x)-\ln(x+2)`,R`On rassemble. Il faut toujours préciser l'intervalle, car $f$ n'est pas définie en $-2$ ni en $1$.`]]},
R248:{q:R`Calculer la dérivée $n$-ième de $x\mapsto\dfrac{x^3-2x+7}{x^2+x-2}$, pour $n\geqslant2$.`,h:R`Dérive $\frac1{x-1}$ une fois, deux fois, trois fois : quel est le motif ?`,
g:[
[R`\Bigl(\frac1{x-1}\Bigr)'=\frac{-1}{(x-1)^2},\quad''=\frac{2}{(x-1)^3},\quad'''=\frac{-6}{(x-1)^4}`,R`On dérive plusieurs fois pour deviner. Le signe alterne, le haut est $1,2,6,\dots=n!$, et la puissance du bas est $n+1$.`],
[R`\Bigl(\frac1{x-1}\Bigr)^{(n)}=\frac{(-1)^nn!}{(x-1)^{n+1}}`,R`La formule générale, qui se prouve par récurrence. Même chose avec $x+2$.`],
[R`(x-1)^{(n)}=0\quad(n\geqslant2)`,R`La partie entière est de degré $1$ : deux dérivations suffisent à l'éliminer. C'est pour cela qu'on suppose $n\geqslant2$.`],
[R`f^{(n)}(x)=(-1)^nn!\Bigl(\frac2{(x-1)^{n+1}}-\frac1{(x+2)^{n+1}}\Bigr)`,R`On additionne avec les coefficients $2$ et $-1$, puis on met $(-1)^nn!$ en facteur. Sans décomposition, ce calcul serait impossible.`]]}
});
METHODES({
R230:{ex:["R232","R234","R225"],h:"Partie entière, factorisation, forme, coefficients.",t:R`Les quatre questions à se poser, dans l'ordre : le degré du haut est-il plus grand ou égal à celui du bas ? (sinon, $E=0$) Comment se factorise le bas ? Quelle est la forme ? Quels sont les nombres ? À la fin, on vérifie toujours avec une valeur simple, par exemple $x=0$.`},
R231:{ex:["R232","R233","R234","R235"],h:R`Deux formules : avec $Q_k$ ou avec $Q'$. Laquelle choisir ?`,t:R`Regarde comment le bas est écrit. **Factorisé**, comme $(x-1)(x+2)$ : on cache le facteur et on remplace. **Développé**, comme $x^3-1$ ou $x^n-1$ : on dérive, c'est immédiat. Pour $\frac1{x^n-1}$, le coefficient en $\omega$ est $\frac1{n\omega^{n-1}}=\frac\omega n$.`},
R238:{ex:["R239","R244"],h:R`Multiplie par $(x-\alpha)^m$, puis remplace $x$ par $\alpha$.`,t:R`C'est encore la méthode du cache, mais elle ne donne que le coefficient de la **plus grande** puissance. Pourquoi pas les autres ? Si on multipliait par $(x-\alpha)$ seulement, le terme $\frac{\lambda_0}{(x-\alpha)^{m-1}}$ partirait à l'infini. Pour les autres coefficients, il faut une limite à l'infini ou une valeur simple.`},
R241:{ex:["R244","R242"],h:"Remplace $x$ par une racine complexe du facteur.",t:R`Une seule évaluation en un nombre complexe donne **deux** équations réelles : la partie réelle et la partie imaginaire. C'est ce qui rend la méthode rapide. Pour $x^2+1$, on prend $i$. Pour $x^2+x+1$, on prend $j$, en utilisant $j^2=-1-j$.`},
R243:{ex:["R239","R242","R244"],h:"Une limite, une valeur simple, la parité, ou la conjugaison.",t:R`Exemple avec la parité : $f(x)=\frac1{x^2-1}=\frac a{x-1}+\frac b{x+1}$. $f$ est paire, donc $f(-x)=\frac a{-x-1}+\frac b{-x+1}=\frac{-b}{x-1}+\frac{-a}{x+1}$ est la même décomposition : $a=-b$. Un seul coefficient à calculer, $a=\frac12$. La limite de $xf(x)$ à l'infini est l'outil le plus rapide pour le dernier coefficient en $\frac1{x-\alpha}$.`}
});
// Sous l'énoncé, on explique l'énoncé (la preuve a sa propre explication)
COURS({
R226:{t:R`Avant tout calcul, on compare les degrés du haut et du bas. Haut plus petit : la partie entière est nulle, pas de division à faire. Sinon, on connaît d'avance le degré de la partie entière.<p>Pour $\frac{x^3-2x+7}{x^2+x-2}$ : $3-2=1$, donc $E$ est de la forme $ax+b$. Si les degrés sont égaux, $E$ est une constante : le quotient des coefficients dominants.`},
R236:{t:R`Le quotient $\frac{Q'}Q$ se décompose sans aucun calcul : un terme par racine, et le coefficient est la multiplicité. Pour $Q=(X-1)^3(X+2)$ : $\frac{Q'}Q=\frac3{x-1}+\frac1{x+2}$.<p>Même si une racine est multiple, il n'y a que des pôles **simples**. On s'en sert pour étudier les racines de $Q'$ à partir de celles de $Q$.`}
});
