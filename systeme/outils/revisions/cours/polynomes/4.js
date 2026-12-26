// ---- Partie IV ----
const mul3=[["simple",x=>x,"traverse"],["double",x=>x*x,"rebondit"],["triple",x=>x*x*x,"s'aplatit et traverse"]];
COURS({
R114:{h:R`On cherche la plus grande puissance de $X-\alpha$ qui…`,p:R`Montre que l'ensemble des $k$ possibles est non vide et majoré.`,
t:R`L'ordre de multiplicité, c'est le nombre de fois où l'on peut mettre $X-\alpha$ en facteur. Dans $(X-1)^3(X+2)$, on peut sortir $X-1$ trois fois, pas quatre : $1$ est racine d'ordre $3$.<p>« D'ordre **au moins** $p$ » veut dire qu'on est sûr de pouvoir le sortir $p$ fois, sans savoir si on pourrait continuer.`,
g:[
[R`\mathcal M=\{k\in\N\mid(X-\alpha)^k\text{ divise }P\}`,R`Pour pouvoir dire « le plus grand », il faut vérifier qu'il existe. Un ensemble d'entiers naturels a un plus grand élément s'il est non vide et majoré.`],
[R`0\in\mathcal M`,R`$(X-\alpha)^0=1$ divise tout polynôme : l'ensemble n'est pas vide.`],
[R`P=(X-\alpha)^kQ,\quad Q\neq0`,R`Prenons $k$ dans l'ensemble. $Q$ n'est pas nul, puisque $P$ ne l'est pas.`],
[R`\deg(P)=k+\deg(Q)\geqslant k`,R`On passe aux degrés : $k$ ne dépasse jamais $\deg(P)$. L'ensemble est majoré, donc le plus grand élément existe.`]]},
R115:{h:"Ordre $1$, ordre $2$, ordre $3$, ordre au moins $2$ : quatre mots.",
t:R`La multiplicité se **voit** sur la courbe, à la façon dont elle rencontre l'axe.`,
v:[...mul3.map(([n,f,m],i)=>({v:cb([[f]],[[0,0]],{x:[-2,2],y:[-3,3]}),t:[R`Racine **simple** : la courbe traverse l'axe franchement, comme une droite.`,R`Racine **double** : la courbe touche l'axe et repart du même côté. Elle « rebondit », et la tangente est horizontale.`,R`Racine **triple** : la courbe s'aplatit sur l'axe, puis traverse. Impair : elle change de côté. Pair : elle reste du même côté.`][i]})),
{v:cb([[x=>(x+1)*(x-1)*(x-1)]],[[-1,0,"simple"],[1,0,"double"]],{x:[-2,2.4],y:[-2,3]}),t:R`Sur $P=(X+1)(X-1)^2$, on lit tout d'un coup d'œil : traversée en $-1$, rebond en $1$. Il y a $2$ racines distinctes, mais $3$ si on compte la double pour deux.`}]},
R116:{h:R`« Ordre exactement $m$ » : après avoir sorti $(X-\alpha)^m$, que ne doit plus faire $Q$ ?`,p:R`Montre que $(X-\alpha)^{m+1}$ divise $(X-\alpha)^mQ$ exactement quand $Q(\alpha)=0$.`,
g:[
[R`P=(X-\alpha)^mQ`,R`« Ordre au moins $m$ » veut dire que $(X-\alpha)^m$ divise $P$ : c'est le premier point, il n'y a rien à prouver.`],
[R`(X-\alpha)^mQ=(X-\alpha)^{m+1}Q_1`,R`Toute la question est : peut-on sortir $X-\alpha$ **une fois de plus** ? Supposons que oui.`],
[R`Q=(X-\alpha)Q_1\implies Q(\alpha)=0`,R`On simplifie par $(X-\alpha)^m$, qui n'est pas nul (intégrité). Alors $Q$ s'annule en $\alpha$.`],
[R`Q(\alpha)=0\implies Q=(X-\alpha)Q_1`,R`Dans l'autre sens, si $Q(\alpha)=0$, on peut mettre $X-\alpha$ en facteur dans $Q$, donc le sortir une fois de plus dans $P$.`],
[R`\text{ordre exactement }m\iff Q(\alpha)\neq0`,R`On peut continuer exactement quand $Q(\alpha)=0$. On est donc arrivé au bout exactement quand $Q(\alpha)\neq0$.`]]},
R118e:{t:R`Ordre $0$ : on peut sortir $X-\alpha$ zéro fois, donc $\alpha$ n'est pas une racine. Cette convention évite de traiter ce cas à part dans les énoncés. Et comme chaque facteur sorti prend un degré, l'ordre ne dépasse jamais $\deg(P)$.`},
R119e:{t:R`Le polynôme nul se laisse diviser par $(X-\alpha)^p$ autant de fois qu'on veut : $0=(X-\alpha)^p\times0$. Il n'y a donc pas de « plus grande puissance ». Dès qu'on parle de l'ordre d'une racine, il faut supposer $P\neq0$.`},
R120:{h:R`On peut sortir tous les facteurs en même temps, avec leurs puissances. Quelle inégalité obtient-on sur les degrés ?`,p:R`Récurrence sur le nombre de racines : quel est l'ordre de la nouvelle racine dans le quotient ?`,
g:[
[R`P=B_1\prod_{i=1}^{r}(X-\alpha_i)^{m_i}`,R`Récurrence : avec une seule racine, c'est la définition de l'ordre. On suppose qu'on sait sortir les $r$ premiers facteurs, et on prend une racine de plus, $\alpha_0$, d'ordre au moins $m_0$ dans $P$.`],
[R`B_1=(X-\alpha_0)^{\z s}B,\quad B(\alpha_0)\neq0`,R`On note $s$ l'ordre de $\alpha_0$ dans le quotient $B_1$. On veut montrer que $s\geqslant m_0$.`],
[R`P=(X-\alpha_0)^s\;\underbrace{B\prod_{i=1}^{r}(X-\alpha_i)^{m_i}}_{B_2}`,R`On remplace dans $P$ et on regroupe tout le reste dans $B_2$.`],
[R`B_2(\alpha_0)=B(\alpha_0)\prod_{i=1}^{r}(\alpha_0-\alpha_i)^{m_i}\neq0`,R`Aucun facteur n'est nul : $B(\alpha_0)\neq0$ par choix de $s$, et $\alpha_0\neq\alpha_i$ car les racines sont distinctes.`],
[R`\text{ordre de }\alpha_0\text{ dans }P=s\geqslant m_0`,R`L'ordre de $\alpha_0$ dans $P$ est donc exactement $s$. Or on savait qu'il vaut au moins $m_0$.`],
[R`\prod_{i=0}^{r}(X-\alpha_i)^{m_i}\mid P`,R`On peut donc sortir aussi $(X-\alpha_0)^{m_0}$ : la récurrence avance.`],
[R`m_1+\dots+m_r\leqslant\deg(P)`,R`Si $P\neq0$, un diviseur a un degré plus petit ou égal. Le degré du produit est la somme des $m_i$.`]]},
R121:{h:R`Une racine d'ordre $3$ compte pour combien ?`,t:R`Deux façons de compter les mêmes racines. Pour $(X-1)^2(X+5)$ : les racines **distinctes** sont $1$ et $-5$, il y en a deux. **Avec multiplicité**, on écrit la liste $1,1,-5$ : il y en a trois. La seconde façon est la plus utile, car elle se compare au degré.`},
R124:{h:"C'est la version améliorée du nombre maximal de racines distinctes.",p:R`Le produit des $(X-\alpha_i)^{m_i}$ divise $P$ : quel est son degré ?`,
g:[
[R`\prod_{i=1}^{r}(X-\alpha_i)^{m_i}\mid P`,R`On prend toutes les racines distinctes de $P$, avec leurs ordres. Le théorème~\ref{e:R120} permet de tout sortir.`],
[R`\deg\Bigl(\prod_{i=1}^{r}(X-\alpha_i)^{m_i}\Bigr)=m_1+\dots+m_r`,R`Le degré d'un produit est la somme des degrés, et $(X-\alpha_i)^{m_i}$ est de degré $m_i$.`],
[R`m_1+\dots+m_r\leqslant n`,R`Un diviseur de $P\neq0$ a un degré au plus $n$. Or $m_1+\dots+m_r$ est exactement le nombre de racines comptées avec multiplicité.`]]},
R124e:{t:R`Pourquoi est-il si important ? Parce qu'il transforme un problème de **calcul** en un problème de **comptage**. Prouver qu'un polynôme est nul, que deux polynômes sont égaux, qu'on a trouvé toutes les racines : à chaque fois, on compte et on compare au degré.`},
R125:{h:R`Degré au plus $n$, et $n+1$ racines…`,p:"Par l'absurde : combien de racines au maximum si $P$ n'est pas nul ?",
g:[
[R`P\in\K_n[X],\quad\text{au moins }n+1\text{ racines}`,R`On compte avec multiplicité. On suppose, par l'absurde, que $P\neq0$.`],
[R`\text{nombre de racines}\leqslant\deg(P)\leqslant n`,R`Un polynôme non nul n'a pas plus de racines que son degré (théorème~\ref{e:R124}).`],
[R`n+1\leqslant n`,R`C'est impossible. Donc $P=0$. L'intérêt par rapport au corollaire~\ref{e:R97} : une racine triple compte ici pour trois.`]]},
R127e:{t:R`Le théorème dit « **au plus** $n$ racines », pas « exactement $n$ ». Sur $\R$, il peut en manquer : $X^2+1$ n'en a aucune. Sur $\C$, il n'en manque jamais, et c'est le théorème de d'Alembert-Gauss.`},
R129:{h:"Entièrement découpé en facteurs de degré $1$."},
R129e:{t:R`Quand un polynôme est scindé, sa forme factorisée est sa carte d'identité. Dans $5(X-1)^2(X+3)$, on lit : le coefficient dominant $5$, les racines $1$ et $-3$, et leurs multiplicités $2$ et $1$. Une constante non nulle est scindée aussi, avec zéro facteur.`},
R130:{h:R`Compare le nombre de racines et le degré.`,p:R`Sors tous les facteurs $(X-\alpha_k)^{m_k}$ : quel est le degré du quotient ?`,
g:[
[R`P=\lambda\prod_{k=1}^{r}(X-\alpha_k)^{m_k}\implies\sum m_k=n`,R`**Sens direct.** Si $P$ est scindé, on lit son degré sur la forme factorisée : c'est la somme des exposants.`],
[R`P=\Bigl(\prod_{k=1}^{r}(X-\alpha_k)^{m_k}\Bigr)Q`,R`**Réciproque.** On suppose que la somme des $m_k$ vaut $n$. On sort tous les facteurs possibles (théorème~\ref{e:R120}).`],
[R`n=n+\deg(Q)`,R`Le produit est déjà de degré $n$ : il ne reste plus de place pour $Q$.`],
[R`\deg(Q)=0`,R`$Q$ est une constante non nulle : $P$ est donc un nombre fois des facteurs de degré $1$. Il est scindé.`]]},
R131:{h:R`$n$ racines distinctes et un degré au plus $n$ : que vaut le degré ?`,p:R`Encadre le degré, puis la somme des multiplicités.`,
g:[
[R`n\leqslant\deg(P)`,R`$P$ est non nul et a $n$ racines distinctes : son degré est au moins $n$ (corollaire~\ref{e:R96}).`],
[R`\deg(P)\leqslant n\implies\deg(P)=n`,R`Or $P\in\K_n[X]$ : son degré est aussi au plus $n$. Il vaut donc exactement $n$.`],
[R`n\leqslant\sum m_i\leqslant n`,R`Chaque racine compte au moins une fois, d'où l'inégalité de gauche. Celle de droite vient du théorème~\ref{e:R124}.`],
[R`\sum m_i=\deg(P)`,R`Le compte est bon : $P$ est scindé (proposition~\ref{e:R130}), et toutes ses racines sont simples.`]]},
R132e:{t:R`Un polynôme n'est pas scindé « tout court ». $X^2+1$ est entièrement découpé si on autorise les complexes : $(X-i)(X+i)$. Avec des réels seulement, on ne peut pas le couper.`},
R135:{h:"Dans la forme développée, quels coefficients regarder ? Attention aux signes.",p:R`Développe $a_n\prod(X-\alpha_i)$ : comment obtenir un terme en $X^{n-1}$ ?`},
R136:{h:R`Développe $a_2(X-\alpha_1)(X-\alpha_2)$.`,p:"Développe la forme factorisée, puis identifie.",
g:[
[R`P=a_2(X-\alpha_1)(X-\alpha_2)`,R`$P$ est de degré $2$ et on connaît ses deux racines : on l'écrit sous forme factorisée, sans oublier $a_2$.`],
[R`=a_2\bigl(X^2\z{-\alpha_1X-\alpha_2X}+\alpha_1\alpha_2\bigr)`,R`On développe le produit.`],
[R`=a_2X^2-a_2(\alpha_1+\alpha_2)X+a_2\alpha_1\alpha_2`,R`On regroupe les deux termes en $X$ et on distribue $a_2$.`],
[R`a_1=-a_2(\alpha_1+\alpha_2),\qquad a_0=a_2\,\alpha_1\alpha_2`,R`On identifie avec $a_2X^2+a_1X+a_0$.`],
[R`\alpha_1+\alpha_2=-\frac{a_1}{a_2},\qquad\alpha_1\alpha_2=\frac{a_0}{a_2}`,R`On divise par $a_2\neq0$. Très pratique : pour $X^2-5X+6$, on cherche deux nombres de somme $5$ et de produit $6$. Ce sont $2$ et $3$.`]]},
R137:{h:R`Deux nombres dont on connaît la somme $s$ et le produit $p$ : racines de quel polynôme ?`,p:R`Développe $(X-\alpha_1)(X-\alpha_2)$.`,
v:[
{v:fa(["\\alpha_1+\\alpha_2=7","\\alpha_1\\alpha_2=10"]),t:R`On cherche deux nombres de somme $7$ et de produit $10$. Par substitution, on tomberait sur une équation du second degré. Autant l'écrire tout de suite.`},
{v:fa([ok("X^2-7X+10")]),t:R`On forme $X^2-sX+p$. Attention : **moins** la somme, **plus** le produit.`},
{v:fa([ok("(X-2)(X-5)")]),t:R`$\Delta=49-40=9$, donc les racines sont $\frac{7-3}2=2$ et $\frac{7+3}2=5$. Les solutions du système sont $(2,5)$ et $(5,2)$.`}],
g:[
[R`(X-\alpha_1)(X-\alpha_2)=X^2-(\alpha_1+\alpha_2)X+\alpha_1\alpha_2`,R`On part d'un polynôme dont on connaît les racines, et on développe.`],
[R`=X^2-sX+p`,R`**Sens direct.** On remplace grâce au système : $\alpha_1$ et $\alpha_2$ sont bien les racines de ce polynôme.`],
[R`X^2-sX+p=(X-\alpha_1)(X-\alpha_2)`,R`**Réciproque.** Si $\alpha_1$ et $\alpha_2$ sont les deux racines, le produit divise le polynôme. Même degré, même coefficient dominant : ils sont égaux.`],
[R`\alpha_1+\alpha_2=s,\qquad\alpha_1\alpha_2=p`,R`On lit la somme et le produit avec la propriété~\ref{e:R136}.`]]},
R139:{h:"Trois formules : les racines une par une, deux par deux, trois par trois. Et les signes ?",p:R`Développe $a_3(X-\alpha_1)(X-\alpha_2)(X-\alpha_3)$ et regroupe par puissance.`,
g:[
[R`P=a_3(X-\alpha_1)(X-\alpha_2)(X-\alpha_3)`,R`On part de la forme factorisée.`],
[R`-(\alpha_1+\alpha_2+\alpha_3)X^2`,R`Pour $X^2$ : on prend $X$ dans deux facteurs et $-\alpha_i$ dans le troisième. Trois choix, un signe $-$.`],
[R`+(\alpha_1\alpha_2+\alpha_1\alpha_3+\alpha_2\alpha_3)X`,R`Pour $X$ : $X$ dans un seul facteur, et deux fois $-\alpha_i$. Les deux signes $-$ se compensent.`],
[R`-\alpha_1\alpha_2\alpha_3`,R`Sans $X$ : trois fois $-\alpha_i$, donc un signe $-$.`],
[R`\frac{a_2}{a_3}=-(\alpha_1+\alpha_2+\alpha_3),\ \frac{a_1}{a_3}=\alpha_1\alpha_2+\dots,\ \frac{a_0}{a_3}=-\alpha_1\alpha_2\alpha_3`,R`On identifie, puis on divise par $a_3$. Les signes alternent : $-$, $+$, $-$.`]]},
R140:{h:R`$\sigma_k$ : on multiplie les racines $k$ par $k$ et on additionne. Quel coefficient lui correspond ?`,p:R`Dans chaque facteur, on choisit $X$ ou $-\alpha_i$. Combien de fois faut-il choisir $X$ pour obtenir $X^{n-k}$ ?`},
R140e:{t:R`« Symétrique » veut dire que l'expression ne change pas si on échange deux racines. $\alpha_1+\alpha_2$ est symétrique, $\alpha_1-\alpha_2$ ne l'est pas. Les coefficients d'un polynôme ne peuvent donner que des expressions symétriques, puisque l'ordre des facteurs $(X-\alpha_i)$ n'a pas d'importance.`},
R142:{h:"Lis les relations coefficients-racines dans l'autre sens.",p:R`Quel polynôme a pour racines $\alpha_1,\dots,\alpha_n$, de façon évidente ?`,
g:[
[R`Q=\prod_{i=1}^{n}(X-\alpha_i)`,R`On fabrique directement un polynôme qui a ces racines.`],
[R`Q=X^n-\sigma_1X^{n-1}+\dots+(-1)^n\sigma_n`,R`On le développe avec le théorème~\ref{e:R140} (son coefficient dominant est $1$). C'est le polynôme de l'énoncé.`],
[R`Q(\alpha_i)=0`,R`Ses racines se lisent sur la première écriture. Donc, si on connaît les $\sigma_k$ de nombres inconnus, on sait de quel polynôme ils sont racines.`]]},
R143e:{t:R`Les relations donnent des **renseignements** sur les racines (leur somme, leur produit…), pas les racines elles-mêmes. C'est comme connaître la somme des âges d'un groupe : on ne sait pas quel âge a chaque personne.`}
});
EXEMPLES({
R117:{q:R`Écrire, avec une factorisation, que $\alpha$ est racine **simple** de $P\neq0$.`,h:R`Applique la caractérisation de l'ordre avec $m=1$.`,t:R`C'est la proposition~\ref{e:R116} avec $m=1$. On peut sortir $X-\alpha$ une fois, et pas deux. Dans $P=(X-2)(X+1)$, on a $Q=X+1$ et $Q(2)=3\neq0$ : $2$ est bien une racine simple.`},
R122:{q:R`Combien de racines distinctes possède $(X-1)^4X^2(X+2)$ ? Et comptées avec multiplicité ?`,h:R`$X^2=(X-0)^2$.`,t:R`On lit chaque facteur : $(X-1)^4$ donne $1$ quatre fois, $X^2=(X-0)^2$ donne $0$ deux fois, et $X+2$ donne $-2$ une fois. Racines distinctes : $3$. Avec multiplicité : $4+2+1=7$, qui est aussi le degré.`},
R123:{q:R`Combien de racines distinctes possède $(X-1)(X-2)^2(X-3)^3$ ? Et comptées avec multiplicité ?`,h:"Additionne les exposants.",t:R`Trois facteurs différents, donc $3$ racines distinctes. On additionne les exposants pour compter avec multiplicité : $1+2+3=6$.`,
v:[{v:cb([[x=>(x-1)*(x-2)**2*(x-3)**3*6]],[[1,0,"1"],[2,0,"2"],[3,0,"3"]],{x:[.7,3.6],y:[-2,3]}),t:R`Sur la courbe (étirée en hauteur) : traversée franche en $1$ (simple), rebond en $2$ (double), traversée aplatie en $3$ (triple).`}]},
R126:{q:R`$P\in\K_4[X]$ est divisible par $(X-2)^3$ et par $(X-1)^2$. Que dire de $P$ ?`,h:"Compte les racines avec multiplicité.",
g:[
[R`(X-2)^3\mid P\implies\text{ordre de }2\geqslant3`,R`On traduit la première divisibilité en ordre de multiplicité.`],
[R`(X-1)^2\mid P\implies\text{ordre de }1\geqslant2`,R`Même chose pour la seconde.`],
[R`3+2=5>4`,R`$P$ a au moins $5$ racines comptées avec multiplicité, alors que son degré est au plus $4$.`],
[R`P=0`,R`Trop de racines : $P$ est nul (corollaire~\ref{e:R125}). En comptant seulement les racines distinctes ($2$ racines), on n'aurait rien pu dire.`]]},
R133:{q:R`Factoriser $X^n-1$ dans $\C[X]$.`,h:R`Quelles sont les solutions de $z^n=1$, et combien y en a-t-il ?`,
g:[
[R`z^n-1=0\iff z^n=1`,R`On cherche les racines. Ce sont les racines $n$-ièmes de l'unité.`],
[R`1,\ \omega,\ \omega^2,\dots,\omega^{n-1}\quad\text{avec }\omega=e^{\frac{2i\pi}n}`,R`Il y en a $n$, toutes différentes. Sur le cercle, elles forment un polygone régulier.`],
[R`n\text{ racines distinctes},\quad\deg=n`,R`On ne peut pas en avoir plus que le degré : on les a toutes, elles sont simples, et le polynôme est scindé.`],
[R`X^n-1=a_n\prod_{k=0}^{n-1}(X-\omega^k)`,R`On écrit la forme factorisée, sans oublier le coefficient dominant.`],
[R`a_n=1`,R`Le coefficient de $X^n$ dans $X^n-1$ est $1$.`]],
v:[{v:plan([[1,0,"1",1],[0,1,"i",1],[-1,0,"−1",1],[0,-1,"−i",1]],{cercle:1,e:1.6}),t:R`Pour $n=4$, les racines forment un carré :\[X^4-1=(X-1)(X-i)(X+1)(X+i)\]`},{v:plan([0,1,2,3,4,5].map(k=>[Math.cos(k*Math.PI/3),Math.sin(k*Math.PI/3),["1","ω","ω²","−1","ω⁴","ω⁵"][k],1]),{cercle:1}),t:R`Pour $n=6$, un hexagone régulier. Chaque sommet donne un facteur $X-\omega^k$.`}]},
R134:{q:R`Écrire la forme scindée de $X^3+27$ sur $\C$.`,h:R`Écris $-27$ sous la forme $\bigl(3e^{i\theta}\bigr)^3$.`,
g:[
[R`z^3=-27`,R`On cherche les racines.`],
[R`-27=27\,e^{i\pi}=\bigl(3e^{\frac{i\pi}3}\bigr)^3`,R`$-1=e^{i\pi}$, puis on prend une racine cubique : $27=3^3$, et on divise l'angle par $3$.`],
[R`\Bigl(\frac{z}{3e^{i\pi/3}}\Bigr)^3=1`,R`On divise des deux côtés : on retombe sur les racines cubiques de l'unité, $e^{\frac{2ik\pi}3}$ avec $k=0,1,2$.`],
[R`z=3e^{\frac{i\pi}3+\frac{2ik\pi}3}`,R`$k=0$ : $3e^{\frac{i\pi}3}$. $k=1$ : $3e^{i\pi}=-3$. $k=2$ : $3e^{\frac{5i\pi}3}=3e^{-\frac{i\pi}3}$.`],
[R`X^3+27=(X+3)\bigl(X-3e^{\frac{i\pi}3}\bigr)\bigl(X-3e^{-\frac{i\pi}3}\bigr)`,R`Trois racines distinctes pour un degré $3$, et un coefficient dominant égal à $1$. À la racine $-3$ correspond le facteur $X+3$.`]],
v:[{v:plan([[1.5,2.6,"3e^(iπ/3)",1],[-3,0,"−3",1],[1.5,-2.6,"3e^(−iπ/3)",1]],{cercle:3,e:4.8}),t:R`Les trois racines sont sur le cercle de rayon $3$ et forment un triangle équilatéral. Les deux racines non réelles sont conjuguées.`}]},
R138:{q:R`Calculer la somme et le produit des racines $n$-ièmes de l'unité, pour $n\geqslant2$.`,h:R`De quel polynôme sont-elles les racines ? Lis ses coefficients.`,
g:[
[R`X^n-1=X^n+\z0X^{n-1}+\dots+0X\z{-1}`,R`Les racines $n$-ièmes de l'unité sont les racines de ce polynôme. On écrit tous ses coefficients : $a_n=1$, $a_{n-1}=0$ (car $n\geqslant2$) et $a_0=-1$.`],
[R`\sum\omega=-\frac{a_{n-1}}{a_n}=-\frac01=0`,R`Formule de la somme (proposition~\ref{e:R135}). Sur le cercle, les points se compensent.`],
[R`\prod\omega=(-1)^n\frac{a_0}{a_n}=(-1)^n\times(-1)`,R`Formule du produit.`],
[R`=(-1)^{n+1}`,R`On ajoute $1$ à l'exposant. C'est aussi $(-1)^{n-1}$, car les deux exposants diffèrent de $2$.`]]},
R141:{q:R`Écrire $\sigma_1,\sigma_2,\sigma_3,\sigma_4$ pour quatre nombres $\alpha_1,\dots,\alpha_4$.`,h:R`Pour $\sigma_2$, combien y a-t-il de façons de choisir $2$ nombres parmi $4$ ?`,t:R`On choisit $k$ nombres parmi les $4$, on les multiplie, et on additionne tous les choix. Pour vérifier qu'on n'a rien oublié, on compte les termes : $\binom41=4$, $\binom42=6$, $\binom43=4$ et $\binom44=1$. Pour ne pas se perdre, on écrit les indices toujours dans l'ordre croissant.`},
R144:{q:R`On note $x,y,z$ les trois racines complexes de $X^3-3X+4$. Trouver le polynôme unitaire de degré $3$ dont les racines sont $xy$, $xz$ et $yz$.`,h:R`Ne cherche surtout pas $x$, $y$ et $z$. Utilise $\sigma_1$, $\sigma_2$ et $\sigma_3$.`,
g:[
[R`X^3+\z0X^2-3X+4`,R`On lit les coefficients, avec le $0$ de $X^2$. Les relations donnent $\sigma_1=0$, $\sigma_2=-3$ et $\sigma_3=-4$ (signes : $-$, $+$, $-$).`],
[R`(X-xy)(X-xz)(X-yz)`,R`Le polynôme cherché, de façon évidente. On le développe : il faut la somme, les produits deux à deux et le produit de $xy,xz,yz$.`],
[R`xy+xz+yz=\sigma_2`,R`Somme des nouvelles racines : on reconnaît $\sigma_2$.`],
[R`x^2yz+xy^2z+xyz^2=xyz\,(x+y+z)=\sigma_3\sigma_1`,R`Produits deux à deux : $xyz$ est présent partout, on le met en facteur.`],
[R`xy\cdot xz\cdot yz=x^2y^2z^2=\sigma_3^2`,R`Produit des trois.`],
[R`X^3-\sigma_2X^2+\sigma_1\sigma_3X-\sigma_3^2`,R`On remplace dans le développement, avec les signes $-$, $+$, $-$.`],
[R`=X^3+3X^2+0X-16`,R`$-\sigma_2=3$, $\sigma_1\sigma_3=0$ et $-\sigma_3^2=-16$. On n'a jamais calculé $x$, $y$ ni $z$.`]]}
});
METHODES({R128:{ex:["R126"],h:R`Compare les racines de $Q$ à celles de $P$.`,
t:R`Exemple : montrer que $Q=(X-1)^2(X+1)$ divise $P=X^3-X^2-X+1$. On a $P(-1)=-1-1+1+1=0$. Et $P(1)=0$, $P'(1)=3-2-1=0$ : $1$ est racine d'ordre au moins $2$. Donc $Q$ divise $P$. (Ici ils sont même égaux.) Attention à ne pas oublier les **multiplicités** : vérifier seulement $P(1)=0$ ne suffirait pas.`}});
// Sous l'énoncé, on explique l'énoncé (la preuve a sa propre explication)
COURS({
R116:{t:R`Comment savoir si on a sorti **assez** de facteurs ? On écrit $P=(X-\alpha)^mQ$ et on regarde ce qui reste. Si $Q(\alpha)=0$, on peut encore en sortir un. Si $Q(\alpha)\neq0$, on est au bout, et l'ordre est exactement $m$.<p>Exemple : $P=(X-1)^2(X^2-1)$. L'ordre de $1$ n'est pas $2$, car $Q=X^2-1$ s'annule en $1$. En sortant un facteur de plus, $P=(X-1)^3(X+1)$, et cette fois $Q(1)=2\neq0$ : l'ordre est $3$.`},
R120:{t:R`C'est la version complète de « une racine donne un facteur » : on sort tous les facteurs en même temps, chacun avec sa puissance. Si $2$ est racine double et $5$ racine triple, alors $(X-2)^2(X-5)^3$ divise $P$.<p>La seconde partie compte les degrés : ces facteurs prennent $2+3=5$ degrés, donc $\deg(P)\geqslant5$. C'est très utile pour montrer qu'un polynôme est nul ou qu'on a trouvé toutes ses racines.`},
R124:{t:R`On savait qu'un polynôme de degré $n$ a au plus $n$ racines distinctes. Ici, c'est plus fort : même en comptant une racine double pour deux et une triple pour trois, on ne dépasse pas $n$.<p>Exemple : si un polynôme de degré $4$ a une racine triple, il peut avoir au plus **une** autre racine, simple.`},
R125:{t:R`C'est le théorème précédent, prêt à l'emploi : on compte les racines avec leurs multiplicités, et si on dépasse la limite, $P=0$.<p>Exemple : $P\in\K_3[X]$ avec $1$ et $2$ racines doubles. Cela fait $4$ racines pour un degré au plus $3$, donc $P=0$. En comptant seulement les racines distinctes, on n'en verrait que $2$, et on ne pourrait rien dire.`},
R130:{t:R`Pour savoir si un polynôme est scindé, il suffit de compter. $P=(X-1)^2(X+3)$ est de degré $3$ et ses racines comptées avec multiplicité sont $1,1,-3$ : trois, le compte est bon, il est scindé.<p>$Q=(X-1)(X^2+1)$ est aussi de degré $3$, mais il n'a qu'une racine réelle : il en manque deux, donc il n'est pas scindé sur $\R$. Sur $\C$, on retrouve $i$ et $-i$, et le compte est bon.`},
R131:{t:R`Un cas où l'on conclut sans calcul : on sait que le degré est au plus $n$, et on trouve $n$ racines distinctes. Alors le degré vaut exactement $n$, il n'y a pas d'autre racine, elles sont toutes simples, et $P$ est scindé.<p>« Non nul » est indispensable : le polynôme nul est aussi dans $\K_n[X]$ et a toutes les racines qu'on veut.`},
R136:{t:R`En degré $2$, la somme et le produit des racines se lisent sur les coefficients, sans calculer $\Delta$. Pour $2X^2-6X+4$ : somme $-\frac{-6}2=3$ et produit $\frac42=2$. Les racines sont $1$ et $2$.<p>Très pratique pour trouver la seconde racine quand on en connaît une, ou pour vérifier un calcul. Attention au signe $-$ devant la somme.`},
R139:{t:R`En degré $3$, il y a trois renseignements : la somme des racines, la somme des produits deux à deux, et le produit des trois. Pour $X^3-6X^2+11X-6$ : somme $6$, produits deux à deux $11$, produit $6$. Ce sont bien $1$, $2$ et $3$.<p>Pour retenir les signes : ils alternent, $-$, $+$, $-$, en commençant par un moins pour la somme.`},
R142:{t:R`On lit les relations à l'envers. Si on connaît $\sigma_1,\dots,\sigma_n$ pour des nombres inconnus, on peut écrire tout de suite un polynôme dont ces nombres sont les racines. Par exemple, trois nombres avec $\sigma_1=6$, $\sigma_2=11$ et $\sigma_3=6$ sont racines de $X^3-6X^2+11X-6$.<p>C'est la généralisation du système somme-produit à plus de deux nombres.`}
});
