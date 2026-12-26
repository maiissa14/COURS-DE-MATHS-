// ---- Polynômes : premières explications, écrites avant 1.js ----
Object.assign(S,{
R12:R`Pour trouver le coefficient de $X^k$, on cherche toutes les façons d'obtenir $X^k$ : un terme en $X^i$ dans $P$ et un terme en $X^j$ dans $Q$, avec $i+j=k$. On multiplie leurs coefficients, puis on additionne tout.`,
R28:R`Le degré est le plus grand exposant qui apparaît vraiment, c'est-à-dire avec un coefficient non nul.`,
R29:R`Le coefficient dominant est le nombre placé devant la plus grande puissance de $X$. S'il vaut $1$, le polynôme est unitaire.`,
R36:R`En additionnant, on ne crée jamais de puissance plus grande que celles de départ. Mais si les deux degrés sont égaux, les termes les plus hauts peuvent s'annuler : le degré baisse alors.`,
R37:R`Le terme le plus haut du produit vient des deux termes les plus hauts : $a_nX^n\times b_mX^m=a_nb_mX^{n+m}$. Comme $a_n$ et $b_m$ sont non nuls, leur produit l'est aussi : ce terme ne disparaît pas.`,
R46:R`Comme avec les nombres : un produit est nul seulement si l'un des facteurs est nul.`,
R48:R`On peut simplifier par $R$ des deux côtés, à condition que $R$ ne soit pas le polynôme nul.`,
W:R`Si les deux termes les plus hauts sont opposés, comme $3X^3$ et $-3X^3$, ils disparaissent dans la somme.`,
R129:R`Scindé veut dire « entièrement découpé » : on peut écrire $P$ comme un nombre multiplié par des morceaux $X-\alpha$, un par racine. Une racine double donne deux fois le même morceau.`,
R135:R`On peut lire la somme et le produit des racines directement sur les coefficients, sans calculer les racines. Attention au signe : il y a toujours un $-$ pour la somme, et $(-1)^n$ pour le produit.`,
R140:R`Si on connaît les racines, on peut retrouver tous les coefficients en développant. Chaque coefficient est, au signe et au facteur $a_n$ près, une somme de produits de racines : une par une pour $\sigma_1$, deux par deux pour $\sigma_2$, et ainsi de suite.`});
Object.assign(H,{R12:R`Quelles puissances de $X$ faut-il multiplier pour obtenir $X^k$ ?`,R28:R`Regarde les coefficients $a_k$ non nuls : lequel a le plus grand indice $k$ ?`,R29:R`Commence par repérer le terme de plus haut degré.`,R36:R`Est-ce une égalité ou une inégalité ? Pense au cas où les termes les plus hauts s'annulent.`,R37:R`Multiplie seulement les deux termes de plus haut degré : $a_nX^n\times b_mX^m$.`,R46:R`Pense à la règle du produit nul dans $\R$.`,R48:R`Que faut-il supposer sur $R$ pour pouvoir simplifier ?`});
Object.assign(HP,{R36:R`Pose $n=\max(\deg P,\deg Q)$ et regarde le coefficient de $X^n$.`,R46:"Utilise la formule du degré d'un produit.",R48:"Fais tout passer du même côté et factorise."});
Object.assign(HX,{R31:R`Repère d'abord la plus grande puissance de $X$.`,R39:R`Additionne d'abord les deux termes en $X^3$.`});
Object.assign(EXQ,{R31:R`Donner le degré et le coefficient dominant de $7X^3+2X^2-X+5$. Le polynôme $X^2+3X-1$ est-il unitaire ?`,R39:R`Soient $P=3X^3+3X-2$ et $Q=-3X^3+X^2$. Que dire du degré de $P+Q$ ?`});
const RT=[-2,-1,1,3];
function gr(n,f=x=>(x+2)*(x+1)*(x-1)*(x-3),k=9){const X0=x=>(x+3)/7*560,Y=y=>120-y*k,p=[];for(let i=0;i<=140;i++){const x=-3+i/20;p.push(X0(x).toFixed(1)+","+Math.max(-40,Math.min(300,Y(f(x)))).toFixed(1))}
return`<svg class="gr" viewBox="0 0 560 240" role="img" aria-label="Courbe du polynôme">`+`<path d="M0 120H560" stroke="var(--mut)"/>${[-2,-1,0,1,2,3].map(x=>`<path d="M${X0(x)} 116v8" stroke="var(--mut)"/>`).join("")}<polyline points="${p.join(" ")}" fill="none" stroke="var(--red)" stroke-width="3"/>${RT.slice(0,n).map((r,i)=>`<g class="${i==n-1?"new":""}"><circle cx="${X0(r)}" cy="120" r="8" fill="#e08a00" stroke="var(--bg)" stroke-width="2"/><text x="${X0(r)+(i==0||i==2?-34:8)}" y="${i==0||i==2?147:i==1?152:150}">${String(r).replace("-","\u2212")}</text></g>`).join("")}</svg>`}
const grid=step=>`<div class="grid"><div class="h"></div>${["1","2X","3X^2"].map(t=>`<div class="h">${km(t)}</div>`).join("")}${[4,5].map((y,j)=>`<div class="h">${km(j?"5X":"4")}</div>`+[1,2,3].map((x,i)=>{const d=i+j;return`<div class="${step==d+1?"on new":step>d+1?"was":""}">${step>d?km(x*y+(d?d>1?"X^"+d:"X":"")):"?"}</div>`}).join("")).join("")}</div>`;
const F=["X+2","X+1","X-1","X-3"].map(x=>"("+x+")");
Object.assign(AN,{R12:[
R`On veut développer $(1+2X+3X^2)(4+5X)$. Chaque case est un produit $a_ib_j$. Les cases d'une même diagonale donnent la même puissance de $X$.`,
R`Degré $0$ : une seule façon, $0+0$.\[c_0=a_0b_0=1\times4=4\]`,R`Degré $1$ : $0+1$ ou $1+0$.\[\begin{aligned}c_1&=a_0b_1+a_1b_0\\&=1\times5+2\times4\\&=5+8=13\end{aligned}\]`,
R`Degré $2$ : $1+1$ ou $2+0$.\[\begin{aligned}c_2&=a_1b_1+a_2b_0\\&=2\times5+3\times4\\&=10+12=22\end{aligned}\]`,R`Degré $3$ : seulement $2+1$.\[c_3=a_2b_1=3\times5=15\]`,
R`On rassemble les quatre coefficients :\[4+13X+22X^2+15X^3\]`].map((t,i)=>({v:grid(i),t})),
R28:[
{v:tl([["$5$","$0X$","$4X^2$","$0X^3$"]]),t:R`Prenons $P=5+4X^2$. On écrit tous les termes, même ceux dont le coefficient est nul.`},
{v:tl([["$5$","$0X$","$4X^2$",["$0X^3$","no new"]]]),t:R`On part de la plus grande puissance. Le coefficient de $X^3$ est $0$ : ce terme ne compte pas.`},
{v:tl([["$5$","$0X$",["$4X^2$","on new"],["$0X^3$","no"]]]),t:R`On descend. Le coefficient de $X^2$ est $4$, et $4\neq0$ : on s'arrête ici.`},
{v:tl([[["$5$","was"],["$0X$","no"],["$4X^2$","on"],["$0X^3$","no"]]]),t:R`Les indices des coefficients non nuls sont $0$ et $2$. Le plus grand est $2$ :\[\deg(P)=\max\{0,2\}=2\]`},
{v:tl([[["$0$","no new"],["$0X$","no new"],["$0X^2$","no new"],["$0X^3$","no new"]]]),t:R`Et le polynôme nul ? Aucun coefficient n'est non nul, donc il n'y a pas de plus grand indice. On convient que $\deg(0)=-\infty$.`}],
R29:[
{v:tl([["$7X^3$","$2X^2$","$-X$","$5$"]]),t:R`Prenons l'exemple du cours : $7X^3+2X^2-X+5$.`},
{v:tl([[["$7X^3$","on new"],"$2X^2$","$-X$","$5$"]]),t:R`Le terme de plus haut degré est $7X^3$. Le degré est donc $3$.`},
{v:tl([[["$7$","on new"],"$2X^2$","$-X$","$5$"]]),t:R`On garde seulement le nombre devant $X^3$ : le coefficient dominant est $7$. Comme $7\neq1$, le polynôme n'est pas unitaire.`},
{v:tl([[["$1X^2$","on new"],"$3X$","$-1$"]]),t:R`Pour $X^2+3X-1$, le terme le plus haut est $X^2=1X^2$. Le coefficient dominant vaut $1$ : ce polynôme est unitaire.`}],
R36:[
{v:tl([["$P$","$0X^3$","$2X^2$","$X$","$1$"],["$Q$","$4X^3$","$X^2$","$0X$","$-5$"]]),t:R`Prenons $P=2X^2+X+1$ (degré $2$) et $Q=4X^3+X^2-5$ (degré $3$). On range les termes par degré.`},
{v:tl([["$P$","$0X^3$",["$2X^2$","was"],["$X$","was"],["$1$","was"]],["$Q$","$4X^3$",["$X^2$","was"],["$0X$","was"],["$-5$","was"]],["$P+Q$","?",["$3X^2$","new was"],["$X$","new was"],["$-4$","new was"]]]),t:R`On additionne colonne par colonne :\[2+1=3,\ \ 1+0=1,\ \ 1-5=-4\]`},
{v:tl([["$P$",["$0X^3$","on"],"$2X^2$","$X$","$1$"],["$Q$",["$4X^3$","on"],"$X^2$","$0X$","$-5$"],["$P+Q$",["$4X^3$","on new"],"$3X^2$","$X$","$-4$"]]),t:R`Dans la colonne la plus haute, $P$ n'a rien : $0+4=4\neq0$. Le terme $4X^3$ ne peut pas disparaître.`},
{v:tl([["$P+Q$",["$4X^3$","on"],"$3X^2$","$X$","$-4$"]]),t:R`Les degrés sont différents, donc on a l'égalité :\[\deg(P+Q)=\max(2,3)=3\]`}],
W:[
{v:tl([["$P$","$3X^3$","$0X^2$","$3X$","$-2$"],["$Q$","$-3X^3$","$X^2$","$0X$","$0$"]]),t:R`L'exemple du cours : $P=3X^3+3X-2$ et $Q=-3X^3+X^2$. Les deux sont de degré $3$.`},
{v:tl([["$P$",["$3X^3$","on"],"$0X^2$","$3X$","$-2$"],["$Q$",["$-3X^3$","on"],"$X^2$","$0X$","$0$"],["$P+Q$",["$0X^3$","no new"],"?","?","?"]]),t:R`Dans la colonne la plus haute, $3+(-3)=0$ : le terme en $X^3$ disparaît.`},
{v:tl([["$P$","$3X^3$","$0X^2$","$3X$","$-2$"],["$Q$","$-3X^3$","$X^2$","$0X$","$0$"],["$P+Q$",["$0X^3$","no"],["$X^2$","on new"],["$3X$","new was"],["$-2$","new was"]]]),t:R`Il reste $P+Q=X^2+3X-2$, donc $\deg(P+Q)=2$. Le degré est passé de $3$ à $2$.`}],
R37:[
{v:fa(["(1+2X+3X^2)","(4+5X)"]),t:R`Petit cas : $P=1+2X+3X^2$ est de degré $2$ et $Q=4+5X$ est de degré $1$.`},
{v:fa([["3X^2","on new"],["5X","on new"]]),t:R`On garde le terme le plus haut de chaque polynôme. Tous les autres produits donneront un degré plus petit.`},
{v:fa([["3X^2\\times5X=15X^3","on new"]]),t:R`On multiplie les nombres et on ajoute les exposants : $3\times5=15$ et $2+1=3$.\[\deg(PQ)=3=2+1\]`},
{v:fa([["a_nX^n","on new"],["b_mX^m","on new"]]),t:R`Cas général : $P$ est de degré $n$ et $Q$ de degré $m$, avec $a_n\neq0$ et $b_m\neq0$.`},
{v:fa([["a_nb_mX^{n+m}","on new"]]),t:R`Le produit $a_nb_m$ de deux nombres non nuls est non nul. Le terme en $X^{n+m}$ existe donc vraiment :\[\deg(PQ)=n+m\]`}],
R46:[
{v:fa(["(X-1)","(X+2)"]),t:R`Prenons deux polynômes non nuls : $P=X-1$ et $Q=X+2$, chacun de degré $1$.`},
{v:fa([["X\\times X=X^2","on new"]]),t:R`Le terme le plus haut du produit est $X^2$. Il ne peut pas disparaître, donc $PQ\neq0$.`},
{v:fa([["\\deg(PQ)=\\deg(P)+\\deg(Q)","new"]]),t:R`En général, si $P\neq0$ et $Q\neq0$, leurs degrés sont des entiers. Leur somme aussi : $\deg(PQ)$ n'est pas $-\infty$, donc $PQ\neq0$.`},
{v:fa([["PQ=0","on new"],["P=0\\ \\text{ou}\\ Q=0","on new"]]),t:R`On retourne la phrase : si $PQ=0$, alors l'un des deux est nul. La réciproque est immédiate, car $0\times Q=0$ et $P\times0=0$.`}],
R129:[
{v:gr(0),t:R`Petit cas avec $n=4$ : voici la courbe de $P=X^4-X^3-7X^2+X+6$. On cherche où elle coupe l'axe.`},
{v:gr(1)+fa([[F[0],"on new"]]),t:R`Première racine : $-2$. Elle donne le morceau $X-(-2)=X+2$.`},
{v:gr(2)+fa([F[0],[F[1],"on new"]]),t:R`Deuxième racine : $-1$. Elle donne $X+1$.`},
{v:gr(4)+fa([F[0],F[1],[F[2],"on new"],[F[3],"on new"]]),t:R`Il reste les racines $1$ et $3$, qui donnent $X-1$ et $X-3$.`},
{v:gr(4)+fa([["\\lambda=1","on new"],...F]),t:R`Le coefficient de $X^4$ est $1$, donc $\lambda=1$. On a tout découpé en facteurs de degré $1$ : $P$ est scindé sur $\R$.\[P=(X+2)(X+1)(X-1)(X-3)\]`},
{v:gr(0,x=>x*x+1,14),t:R`À l'inverse, la courbe de $X^2+1$ ne coupe jamais l'axe : aucune racine réelle, donc pas scindé sur $\R$. Sur $\C$, il l'est : $X^2+1=(X-i)(X+i)$.`}],
R135:[
{v:fa(F),t:R`On reprend $P=(X+2)(X+1)(X-1)(X-3)$, de racines $-2,-1,1,3$. On développe un facteur à la fois.`},
{v:fa([["(X+2)(X+1)","on new"],F[2],F[3]]),t:R`\[\begin{aligned}(X+2)(X+1)&=X^2+X+2X+2\\&=X^2+3X+2\end{aligned}\]`},
{v:fa([["(X^2+3X+2)(X-1)","on new"],F[3]]),t:R`On distribue $X$, puis $-1$ :\[\begin{aligned}&X^3+3X^2+2X\\&\quad-X^2-3X-2\\&=X^3+2X^2-X-2\end{aligned}\]`},
{v:fa([["(X^3+2X^2-X-2)(X-3)","on new"]]),t:R`On distribue $X$, puis $-3$ :\[\begin{aligned}&X^4+2X^3-X^2-2X\\&\quad-3X^3-6X^2+3X+6\\&=X^4-X^3-7X^2+X+6\end{aligned}\]`},
{v:tl([["$X^4$",["$-X^3$","on new"],"$-7X^2$","$X$","$6$"]]),t:R`Somme des racines : $-2-1+1+3=1$. Dans le polynôme, $a_3=-1$ et $a_4=1$ :\[-\frac{a_3}{a_4}=-\frac{-1}{1}=1\]`},
{v:tl([["$X^4$","$-X^3$","$-7X^2$","$X$",["$6$","on new"]]]),t:R`Produit des racines : $(-2)\times(-1)\times1\times3=6$. Dans le polynôme, $a_0=6$ :\[(-1)^4\,\frac{a_0}{a_4}=1\times\frac{6}{1}=6\]`},
{v:fa([["-\\alpha_i\\,X^{n-1}","on new"]]),t:R`Cas général : pour obtenir $X^{n-1}$, on prend $X$ dans tous les facteurs sauf un, où l'on prend $-\alpha_i$. En additionnant tous les choix, puis en multipliant par $a_n$ :\[a_{n-1}=-a_n(\alpha_1+\dots+\alpha_n)\]`},
{v:fa([["(-\\alpha_1)\\cdots(-\\alpha_n)","on new"]]),t:R`Pour le terme sans $X$, on prend $-\alpha_i$ partout. Il y a $n$ signes $-$ :\[a_0=a_n(-1)^n\alpha_1\cdots\alpha_n\]On divise par $a_n$, puis on multiplie par $(-1)^n$ :\[\alpha_1\cdots\alpha_n=(-1)^n\frac{a_0}{a_n}\]`}]});
function pl(f,pts){const x0=x=>(x+.6)/3.2*560,y0=y=>170-y*42,p=[];if(f)for(let i=0;i<=128;i++){const x=-.6+i*.025;p.push(x0(x).toFixed(1)+","+Math.max(-40,Math.min(280,y0(f(x)))).toFixed(1))}
return`<svg class="gr" viewBox="0 0 560 230" role="img" aria-label="Courbe et points"><path d="M0 170H560M${x0(0)} 0V230" stroke="var(--mut)"/>${f?`<polyline class="new" points="${p.join(" ")}" fill="none" stroke="var(--red)" stroke-width="3"/>`:""}${pts.map(([x,y])=>`<circle cx="${x0(x)}" cy="${y0(y)}" r="9" fill="#e08a00" stroke="var(--bg)" stroke-width="2"/>`).join("")}${[0,1,2].map(x=>`<text x="${x0(x)+10}" y="202">${x}</text>`).join("")}</svg>`}
Object.assign(AN,{
R1e:[
{v:fa([ok("X^2-X")]),t:R`Un polynôme est une **recette de calcul**. Celle-ci dit : « élève l'objet au carré, puis enlève l'objet de départ ». $X$ marque juste la place de l'objet.`},
{v:fa(["X\\to5",ok("5^2-5=20")]),t:R`On donne à la recette le nombre $5$ : son carré est $25$, on enlève $5$, il reste $20$.`},
{v:fa(["X\\to A",ok("A^2-A")]),t:R`On peut aussi lui donner une matrice. Avec $A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$, on calcule d'abord le carré :\[A^2=\begin{pmatrix}1&8\\0&9\end{pmatrix}\]`},
{v:fa(["A^2-A",ok("\\begin{pmatrix}0&6\\\\0&6\\end{pmatrix}")]),t:R`Puis on enlève $A$, case par case : $1-1=0$, $8-2=6$, $0-0=0$ et $9-3=6$. La recette n'a pas changé, seul l'objet a changé.`},
{v:fa(["X\\to f",ok("x\\mapsto f(x)^2-f(x)")]),t:R`Elle marche encore avec une fonction $f$. Voilà pourquoi on sépare le polynôme (la recette) de la fonction polynomiale (la recette appliquée à des nombres).`}],
R2:[
{v:tl([["$1$","$X$","$X^2$","$X^3$"]]),t:R`On part de briques toutes prêtes : les puissances de $X$. La première est $X^0=1$.`},
{v:tl([["$1$","$X$","$X^2$","$X^3$"],[ok("$5$"),ok("$-2$"),ok("$0$"),ok("$4$")]]),t:R`On choisit combien on prend de chaque brique. Ces nombres sont les coefficients : $a_0=5$, $a_1=-2$, $a_2=0$, $a_3=4$.`},
{v:tl([[ok("$5$"),ok("$-2X$"),ok("$0X^2$","no new"),ok("$4X^3$")]]),t:R`On multiplie chaque brique par son coefficient. La brique $X^2$ est prise zéro fois : elle disparaît.`},
{v:fa([ok("P=5-2X+4X^3")]),t:R`On additionne tout : c'est un polynôme. Ici $n=3$, et il y a $n+1=4$ coefficients, car on compte aussi $a_0$.`},
{v:fa([ok("\\sum_{k=0}^{3}a_kX^k")]),t:R`Le signe $\sum$ est un raccourci : on fait $k=0$, puis $1$, $2$, $3$, et on additionne.\[\sum_{k=0}^{3}a_kX^k=a_0+a_1X+a_2X^2+a_3X^3\]`}],
R3e:[
{v:tl([["$5$","$-2$","$0$","$4$"]]),t:R`Reprenons $P=5-2X+4X^3$ et ses quatre coefficients.`},
{v:tl([["$5$","$-2$","$0$","$4$",ok("$0$","no new"),ok("$0$","no new"),ok("$\\dots$","no new")]]),t:R`On peut ajouter autant de zéros qu'on veut après le dernier : $0X^4$, $0X^5$… ne changent rien.`},
{v:fa([ok("\\sum_{k=0}^{+\\infty}a_kX^k")]),t:R`La somme a l'air infinie, mais après $4X^3$ on n'ajoute que des zéros. L'avantage : on n'a plus besoin de dire où $P$ s'arrête.`}],
R4:[
{v:tl([["$P$","$3$","$aX$","$2X^2$"],["$Q$","$3$","$5X$","$bX^2$"]]),t:R`Pour comparer deux polynômes, on les range l'un sous l'autre, degré par degré. À quelles conditions sur $a$ et $b$ a-t-on $P=Q$ ?`},
{v:tl([["$P$",ok("$3$","was"),"$aX$","$2X^2$"],["$Q$",ok("$3$","was"),"$5X$","$bX^2$"]]),t:R`Degré $0$ : $3=3$, c'est bon.`},
{v:tl([["$P$",["$3$","was"],ok("$aX$"),"$2X^2$"],["$Q$",["$3$","was"],ok("$5X$"),"$bX^2$"]]),t:R`Degré $1$ : il faut $a=5$.`},
{v:tl([["$P$",["$3$","was"],["$aX$","was"],ok("$2X^2$")],["$Q$",["$3$","was"],["$5X$","was"],ok("$bX^2$")]]),t:R`Degré $2$ : il faut $b=2$. Donc $P=Q$ exactement quand $a=5$ et $b=2$. Si une seule colonne diffère, les polynômes sont différents.`}],
R4e:[
{v:fa(["(1+X)^3","=","(1+X)(1+X)^2"]),t:R`On calcule le même polynôme de deux façons, puis on compare les coefficients.`},
{v:tl([[ok("$1$"),ok("$3X$"),ok("$3X^2$"),ok("$X^3$")]]),t:R`Première façon, avec la formule du binôme : $(1+X)^3=1+3X+3X^2+X^3$.`},
{v:tl([["$1$","$2X$","$X^2$","$0X^3$"],["$0$","$X$","$2X^2$","$X^3$"]]),t:R`Deuxième façon : $(1+X)^2=1+2X+X^2$. On écrit cette ligne multipliée par $1$, puis multipliée par $X$.`},
{v:tl([["$1$",["$2X$","on"],"$X^2$","$0X^3$"],["$0$",["$X$","on"],"$2X^2$","$X^3$"],["$1$",ok("$3X$"),"$3X^2$","$X^3$"]]),t:R`Dans la colonne de $X$ : $3=2+1$. En identifiant, on a trouvé une formule sur les coefficients binomiaux :\[\binom31=\binom21+\binom20\]`}],
R5e:[
{v:fa([ok("P=3X^2+4X+1")]),t:R`$X$ est une place vide, comme une case dans un formulaire. Ce n'est pas un nombre caché à trouver.`},
{v:fa([ok("X=1","no new"),ok("P(1)")]),t:R`On n'écrit pas « posons $X=1$ ». On dit « évaluons $P$ en $1$ » et on note le résultat $P(1)$.`},
{v:fa([ok("P(1)=3\\times1^2+4\\times1+1")]),t:R`Évaluer, c'est mettre $1$ à chaque place vide :\[P(1)=3+4+1=8\]Le résultat $8$ est un nombre. $P$, lui, reste un polynôme.`}],
R6:[
{v:tl([[ok("$0$"),ok("$0X$"),ok("$0X^2$")]]),t:R`Tous les coefficients valent $0$ : c'est le polynôme nul, noté $0$.`},
{v:tl([[ok("$7$"),["$0X$","no"],["$0X^2$","no"]]]),t:R`Seul $a_0$ peut être non nul : c'est un polynôme constant. Ici $7X^0=7$. Le polynôme nul en fait partie, avec $\lambda=0$.`},
{v:tl([["$7\\times1$","$7\\times2X$","$7\\times X^2$"],[ok("$7$"),ok("$14X$"),ok("$7X^2$")]]),t:R`Multiplier $1+2X+X^2$ par le polynôme constant $7$ revient à multiplier chaque coefficient par le nombre $7$.`},
{v:fa([ok("\\K\\subset\\K[X]")]),t:R`Le nombre $7$ et le polynôme constant $7$ se comportent pareil. On les considère donc comme le même objet : tout nombre de $\K$ est aussi un polynôme.`}],
R7:[
{v:tl([[ok("$5X^3$")]]),t:R`Un seul terme non nul : c'est un monôme. « Mono » veut dire un.`},
{v:tl([["$5X^3$",ok("$-2X$")]]),t:R`Deux termes non nuls : c'est un binôme.`},
{v:tl([["$5X^3$","$-2X$",ok("$1$")]]),t:R`Trois termes non nuls : c'est un trinôme.`},
{v:tl([["$5X^3$",ok("$0X^2$","no new"),"$-2X$","$1$"]]),t:R`Attention : on compte seulement les termes non nuls. $5X^3+0X^2-2X+1$ reste un trinôme.`}],
R8e:[
{v:fa([ok("2+3X")]),t:R`Les coefficients $2$ et $3$ sont réels, donc $2+3X\in\R[X]$.`},
{v:fa([ok("2=2+0i"),ok("3=3+0i")]),t:R`Tout réel est aussi un complexe, de partie imaginaire nulle. Donc $2+3X\in\C[X]$ aussi.`},
{v:fa(["2+3X",ok("1+iX")]),t:R`L'inverse est faux : $1+iX$ est dans $\C[X]$, mais pas dans $\R[X]$, car $i$ n'est pas réel.`}],
R9e:[
{v:tl([[ok("$X+1$")],["affine"]]),t:R`Degré $1$ : affine.`},
{v:tl([["$X+1$",ok("$X^2$")],["affine",ok("quadratique")]]),t:R`Degré $2$ : quadratique, comme un carré.`},
{v:tl([["$X+1$","$X^2$",ok("$X^3$")],["affine","quadratique",ok("cubique")]]),t:R`Degré $3$ : cubique, comme un cube. Ensuite viennent quartique, quintique et sextique.`},
{v:fa(["X^2",ok("3XYZ"),"5X^2Y"]),t:R`Avec plusieurs lettres, on parle de plusieurs indéterminées. $X^2+3XYZ+5X^2Y$ en a trois : $X$, $Y$ et $Z$. Il est ternaire.`}],
R10:[
{v:tl([["$P$","$1$","$2X$","$3X^2$"],["$Q$","$4$","$-X$",""]]),t:R`On additionne $P=1+2X+3X^2$ et $Q=4-X$. On range les termes de même puissance dans la même colonne.`},
{v:tl([["$P$","$1$","$2X$","$3X^2$"],["$Q$","$4$","$-X$",ok("$0X^2$","no new")]]),t:R`$Q$ n'a pas de terme en $X^2$ : on écrit $0X^2$ pour que les deux lignes aient la même longueur.`},
{v:tl([["$P$",["$1$","on"],"$2X$","$3X^2$"],["$Q$",["$4$","on"],"$-X$","$0X^2$"],["$P+Q$",ok("$5$"),"?","?"]]),t:R`Colonne des constantes : $1+4=5$.`},
{v:tl([["$P$","$1$",["$2X$","on"],"$3X^2$"],["$Q$","$4$",["$-X$","on"],"$0X^2$"],["$P+Q$",["$5$","was"],ok("$X$"),"?"]]),t:R`Colonne de $X$ : $2+(-1)=1$, donc $1X=X$.`},
{v:tl([["$P$","$1$","$2X$",["$3X^2$","on"]],["$Q$","$4$","$-X$",["$0X^2$","on"]],["$P+Q$",["$5$","was"],["$X$","was"],ok("$3X^2$")]]),t:R`Colonne de $X^2$ : $3+0=3$. Résultat :\[P+Q=5+X+3X^2\]On ne mélange jamais deux colonnes : $X$ et $X^2$ ne s'additionnent pas.`}],
R11:[
{v:tl([["$1$","$-2X$","$4X^2$"]]),t:R`Prenons $P=1-2X+4X^2$ et $\lambda=3$. On veut trois fois $P$.`},
{v:tl([["$1$","$-2X$","$4X^2$"],[ok("$3$"),ok("$-6X$"),ok("$12X^2$")]]),t:R`Trois fois $P$, c'est trois fois chaque terme : $3\times1=3$, $3\times(-2)=-6$ et $3\times4=12$.`},
{v:fa([ok("3P=3-6X+12X^2")]),t:R`Les puissances de $X$ ne bougent pas : seuls les coefficients changent. Avec $\lambda=0$, on obtiendrait le polynôme nul.`}],
R13e:[
{v:tl([["$P$","$1$","$2X$","",""],["$Q$","$4$","$0X$","$X^2$","$6X^3$"]]),t:R`$P=1+2X$ est plus court que $Q=4+X^2+6X^3$. Pour les additionner, il faut deux lignes de même longueur.`},
{v:tl([["$P$","$1$","$2X$",ok("$0X^2$"),ok("$0X^3$")],["$Q$","$4$","$0X$","$X^2$","$6X^3$"]]),t:R`On complète $P$ avec des zéros : $a_2=0$ et $a_3=0$. Cela ne change pas $P$.`},
{v:tl([["$P$","$1$","$2X$","$0X^2$","$0X^3$"],["$Q$","$4$","$0X$","$X^2$","$6X^3$"],["$P+Q$",ok("$5$"),ok("$2X$"),ok("$X^2$"),ok("$6X^3$")]]),t:R`Maintenant, chaque colonne a deux nombres, et les formules du cours s'appliquent partout.`}],
R15:[
{v:tl([["$P$","$1$","$2X$"],["$Q$","$5$","$-X$"]]),t:R`Prenons $P=1+2X$, $Q=5-X$, $\lambda=2$ et $\mu=3$. On veut $2P+3Q$ : une combinaison linéaire, c'est « un certain nombre de $P$ plus un certain nombre de $Q$ ».`},
{v:tl([["$2P$",ok("$2$"),ok("$4X$")],["$Q$","$5$","$-X$"]]),t:R`On multiplie $P$ par $2$ : $2\times1=2$ et $2\times2=4$.`},
{v:tl([["$2P$","$2$","$4X$"],["$3Q$",ok("$15$"),ok("$-3X$")]]),t:R`On multiplie $Q$ par $3$ : $3\times5=15$ et $3\times(-1)=-3$.`},
{v:tl([["$2P$","$2$","$4X$"],["$3Q$","$15$","$-3X$"],["Total",ok("$17$"),ok("$X$")]]),t:R`On additionne les colonnes : $2+15=17$ et $4-3=1$. Donc\[2P+3Q=17+X\]`},
{v:fa([ok("\\lambda a_k+\\mu b_k")]),t:R`Dans le cas général, c'est le même calcul dans la colonne de $X^k$ : $\lambda$ fois le coefficient de $P$, plus $\mu$ fois celui de $Q$.`}],
R16:[
{v:fa(["P+Q","\\lambda P"]),t:R`« Espace vectoriel » veut dire : on peut additionner et multiplier par un nombre en restant dans l'ensemble, avec les règles de calcul habituelles.`},
{v:tl([["$1+X$","$2-3X$"],[ok("$5$"),ok("$5$")]]),t:R`Vérifions une règle sur un petit cas : a-t-on $5(P+Q)=5P+5Q$ avec $P=1+X$ et $Q=2-3X$ ?`},
{v:fa([ok("5(P+Q)=5(3-2X)=15-10X")]),t:R`À gauche, on additionne d'abord : $P+Q=3-2X$. Puis on multiplie par $5$.`},
{v:fa([ok("5P+5Q=(5+5X)+(10-15X)"),ok("=15-10X")]),t:R`À droite, on multiplie d'abord, puis on additionne. On trouve la même chose : cela marche parce que, dans chaque colonne, c'est une règle sur les nombres. La preuve fait pareil avec toutes les règles.`}],
R29:[
{v:tl([["$4$","$-2X$","$5X^2$"]]),t:R`Prenons $P=4-2X+5X^2$. On cherche le nombre qui accompagne la plus grande puissance.`},
{v:tl([["$4$","$-2X$",ok("$5X^2$")]]),t:R`La plus grande puissance est $X^2$. Attention, c'est le terme de plus haut degré qui compte, pas le premier écrit.`},
{v:fa([ok("5"),"X^2"]),t:R`Le coefficient dominant est $5$, sans le $X^2$. Comme $5\neq1$, $P$ n'est pas unitaire.`},
{v:tl([["$4$","$-2X$",ok("$1X^2$")]]),t:R`En revanche, $4-2X+X^2$ est unitaire : devant $X^2$, il y a un $1$ que l'on n'écrit pas.`}],
R30e:[
{v:tl([[["$0$","no"],["$0X$","no"],["$0X^2$","no"]]]),t:R`Dans le polynôme nul, on cherche le dernier coefficient non nul… il n'y en a pas.`},
{v:fa([ok("P\\neq0\\ ?")]),t:R`Donc pas de coefficient dominant. Avant d'écrire « soit $a_n$ le coefficient dominant de $P$ », il faut dire que $P\neq0$.`}],
R32e:[
{v:tl([[ok("$7$"),["$0X$","no"],["$0X^2$","no"]]]),t:R`$P=7$ : le dernier coefficient non nul est $a_0$, donc $\deg(P)=0$.`},
{v:tl([[ok("$0$","no new"),["$0X$","no"],["$0X^2$","no"]]]),t:R`Mais le polynôme constant $0$ n'est pas de degré $0$ : son degré est $-\infty$. C'est pourquoi on précise « constants **non nuls** ».`}],
R33e:[
{v:tl([["$a_0$","$a_1X$","$a_2X^2$","$a_3X^3$"]]),t:R`On écrit $P=a_0+a_1X+a_2X^2+a_3X^3$. Quel est son degré ? On a envie de dire $3$, mais regardons.`},
{v:tl([["$1$","$2X$",ok("$5X^2$"),ok("$0X^3$","no new")]]),t:R`Si $a_3=0$, par exemple $1+2X+5X^2+0X^3$, le degré est seulement $2$.`},
{v:tl([["$1$","$2X$","$5X^2$",ok("$4X^3$")]]),t:R`Si $a_3\neq0$, par exemple $a_3=4$, le degré est bien $3$.`},
{v:fa([ok("\\deg(P)\\leqslant n"),ok("a_n\\neq0\\iff\\deg(P)=n")]),t:R`L'écriture seule donne une limite à ne pas dépasser. Pour avoir exactement $n$, il faut vérifier $a_n\neq0$.`}],
R34:[
{v:tl([[ok("$2X^2$"),"$-6X$","$4$"]]),t:R`Prenons $P=2X^2-6X+4$. Son coefficient dominant est $2$. On aimerait avoir $1$ à la place.`},
{v:tl([["$\\frac22X^2$","$-\\frac62X$","$\\frac42$"]]),t:R`On divise tous les coefficients par $2$, pas seulement le premier.`},
{v:tl([[ok("$X^2$"),"$-3X$","$2$"]]),t:R`On obtient $X^2-3X+2$, qui est unitaire. On retrouve $P$ en multipliant par $2$ : $P=2(X^2-3X+2)$.`},
{v:fa([ok("a_n\\neq0")]),t:R`Diviser par le coefficient dominant est toujours permis, car il n'est jamais nul. Pour cela, $P$ doit être non nul.`}],
R35e:[
{v:tl([["$P$","$1$","$2X$",["$5X^2$","on"]],["$Q$","$1$","$2X$",["$5X^2$","on"]]]),t:R`Si $P=Q$, ils ont les mêmes coefficients. Le dernier coefficient non nul est donc à la même place.`},
{v:tl([["$X^2$",["$+1$","on"]],["$X^2$",["$+3$","on"]]]),t:R`L'inverse est faux : $X^2+1$ et $X^2+3$ ont le même degré, mais ne sont pas égaux.`},
{v:fa([ok("\\deg(P)\\neq\\deg(Q)"),ok("P\\neq Q")]),t:R`À retenir : si les degrés sont différents, les polynômes sont forcément différents.`}],
R38:[
{v:tl([["$1$",["$2X^2$","on"]]]),t:R`Prenons $P=1+2X^2$, de degré $2$.`},
{v:tl([["$1$","$2X^2$"],["$3$",ok("$6X^2$")]]),t:R`Avec $\lambda=3$ : $3P=3+6X^2$. Le coefficient dominant devient $3\times2=6$, toujours non nul. Le degré reste $2$.`},
{v:tl([["$1$","$2X^2$"],[ok("$0$","no new"),ok("$0X^2$","no new")]]),t:R`Avec $\lambda=0$, tout s'efface : il reste le polynôme nul, de degré $-\infty$.`},
{v:fa([ok("\\deg(\\lambda P)\\leqslant\\deg(P)")]),t:R`Dans les deux cas, le degré n'a pas augmenté. C'est cette inégalité qui sert souvent dans les preuves.`}],
R39e:[
{v:tl([["$P$",["$2X^2$","on"],"$X$","$0$"],["$Q$",["$-2X^2$","on"],"$0X$","$1$"]]),t:R`Prenons $P=2X^2+X$ et $Q=-2X^2+1$, tous les deux de degré $2$. Leurs coefficients dominants sont $2$ et $-2$ : ils sont opposés.`},
{v:tl([["$P$","$2X^2$","$X$","$0$"],["$Q$","$-2X^2$","$0X$","$1$"],["$P+Q$",ok("$0X^2$","no new"),ok("$X$"),ok("$1$")]]),t:R`$2+(-2)=0$ : le terme en $X^2$ disparaît. La somme est $X+1$, de degré $1$ seulement.`},
{v:tl([["$P$",["$2X^2$","on"],"$X$","$0$"],["$Q$",["$5X^2$","on"],"$0X$","$1$"],["$P+Q$",ok("$7X^2$"),"$X$","$1$"]]),t:R`Si les coefficients dominants ne sont pas opposés, par exemple $2$ et $5$, rien ne disparaît : $2+5=7\neq0$.`},
{v:fa([ok("a_n+b_n=0"),ok("a_n=-b_n")]),t:R`Pour deux polynômes de même degré $n$, le degré baisse exactement quand $a_n+b_n=0$, c'est-à-dire quand $a_n=-b_n$.`}],
R40e:[
{v:fa([ok("X-1")]),t:R`$X-1$ est de degré $1$.`},
{v:fa(["(X-1)",ok("(X-4)")]),t:R`On multiplie par $X-4$ : les degrés s'ajoutent, $1+1=2$.\[X^2-5X+4\]`},
{v:fa(["(X-1)","(X-4)",ok("(X+2)")]),t:R`Encore un facteur : $2+1=3$.\[X^3-3X^2-6X+8\]`},
{v:fa([ok("\\prod_{k=1}^{p}(X-\\alpha_k)")]),t:R`Chaque nouveau facteur ajoute $1$ au degré. Avec $p$ facteurs :\[\underbrace{1+1+\dots+1}_{p\text{ fois}}=p\]`}],
R140:[
{v:fa(["X-\\alpha_1","X-\\alpha_2","X-\\alpha_3","X-\\alpha_4"].map(x=>"("+x+")")),t:R`Petit cas : $n=4$. On veut développer ce produit de quatre facteurs sans se perdre dans les calculs.`},
{v:tl([[ok("$X$"),ok("$X$"),ok("$X$"),ok("$X$")]]),t:R`Développer, c'est choisir dans chaque facteur soit $X$, soit $-\alpha_i$, puis multiplier les quatre choix. Il faut faire tous les choix possibles et additionner. Si on prend $X$ partout, on obtient $X^4$.`},
{v:tl([0,1,2,3].map(i=>[0,1,2,3].map(j=>i==j?ok(`$-\\alpha_${j+1}$`):"$X$"))),t:R`Pour obtenir $X^3$, on prend $X$ dans trois facteurs et $-\alpha_i$ dans un seul. Il y a quatre façons, une par ligne. Leur somme est\[-(\alpha_1+\alpha_2+\alpha_3+\alpha_4)X^3=-\sigma_1X^3\]`},
{v:tl([[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]].map(q=>[0,1,2,3].map(j=>q.includes(j)?ok(`$-\\alpha_${j+1}$`):"$X$"))),t:R`Pour obtenir $X^2$, on choisit deux facteurs où l'on prend $-\alpha_i$. Il y a six façons. Deux signes $-$ donnent un $+$ : on obtient $+\sigma_2X^2$, où $\sigma_2$ est la somme des six produits de deux racines.`},
{v:tl([[0,1,2],[0,1,3],[0,2,3],[1,2,3]].map(q=>[0,1,2,3].map(j=>q.includes(j)?ok(`$-\\alpha_${j+1}$`):"$X$"))),t:R`Pour obtenir $X$, on prend trois fois $-\alpha_i$. Trois signes $-$ donnent un $-$ : on obtient $-\sigma_3X$.`},
{v:tl([[0,1,2,3].map(j=>ok(`$-\\alpha_${j+1}$`))]),t:R`Pour le terme sans $X$, on prend $-\alpha_i$ partout : $+\alpha_1\alpha_2\alpha_3\alpha_4=\sigma_4$. Voilà d'où viennent les signes qui alternent :\[X^4-\sigma_1X^3+\sigma_2X^2-\sigma_3X+\sigma_4\]`},
{v:fa([ok("1\\leqslant i_1<\\dots<i_k\\leqslant n")]),t:R`Ce qui est écrit sous le $\sum$ fait peur, mais il dit seulement : « choisis $k$ racines différentes ». L'ordre $i_1<i_2<\dots$ évite de compter deux fois $\alpha_1\alpha_2$ et $\alpha_2\alpha_1$.`},
{v:fa([ok("(-1)^k\\sigma_k\\,X^{n-k}")]),t:R`Cas général : on prend $k$ fois $-\alpha_i$, donc $n-k$ fois $X$. Les $k$ signes $-$ donnent $(-1)^k$. On n'oublie pas le facteur $a_n$ placé devant :\[a_{n-k}=(-1)^k\,a_n\,\sigma_k\]`},
{v:fa([ok("\\sigma_k=(-1)^k\\frac{a_{n-k}}{a_n}")]),t:R`On divise par $a_n$, puis on multiplie par $(-1)^k$. Comme $(-1)^k\times(-1)^k=1$, le signe passe de l'autre côté : c'est la formule du théorème.`},
{v:tl([["$\\sigma_1$","$\\sigma_2$","$\\sigma_3$","$\\sigma_4$"],[ok("$1$"),ok("$-7$"),ok("$-1$"),ok("$6$")]]),t:R`Vérifions avec les racines $-2,-1,1,3$. Par exemple :\[\begin{aligned}\sigma_2&=2-2-6-1-3+3\\&=-7\end{aligned}\]On retrouve $X^4-X^3-7X^2+X+6$, le polynôme développé à la main juste avant.`}],
R111:[
{v:pl(null,[[0,1],[1,3],[2,1]]),t:R`On cherche un polynôme dont la courbe passe par ces trois points : $(0,1)$, $(1,3)$ et $(2,1)$. Il y a $n=3$ points, donc on cherche un degré au plus $2$.`},
{v:pl(x=>(x-1)*(x-2)/2,[[0,1],[1,0],[2,0]]),t:R`On fabrique d'abord un morceau par point. $L_1$ vaut $1$ en $0$, et $0$ aux deux autres points :\[L_1=\frac{(X-1)(X-2)}{(0-1)(0-2)}=\frac{(X-1)(X-2)}{2}\]`},
{v:pl(x=>-x*(x-2),[[0,0],[1,1],[2,0]]),t:R`$L_2$ vaut $1$ en $1$, et $0$ en $0$ et $2$ :\[L_2=\frac{X(X-2)}{(1-0)(1-2)}=-X(X-2)\]`},
{v:pl(x=>x*(x-1)/2,[[0,0],[1,0],[2,1]]),t:R`$L_3$ vaut $1$ en $2$, et $0$ en $0$ et $1$ :\[L_3=\frac{X(X-1)}{(2-0)(2-1)}=\frac{X(X-1)}{2}\]`},
{v:pl(x=>-2*x*x+4*x+1,[[0,1],[1,3],[2,1]]),t:R`On multiplie chaque morceau par la hauteur voulue, puis on additionne : $P=1L_1+3L_2+1L_3$. En $1$, par exemple, $L_1$ et $L_3$ valent $0$, donc $P(1)=3\times1=3$.`},
{v:pl(x=>-2*x*x+4*x+1,[[0,1],[1,3],[2,1]]),t:R`En développant :\[P=-2X^2+4X+1\]Vérification : $P(0)=1$, $P(1)=-2+4+1=3$ et $P(2)=-8+8+1=1$.`},
{v:fa([ok("P-Q")]),t:R`C'est le seul polynôme possible. Si $Q$ convenait aussi, $P-Q$ serait nul aux trois points : il aurait $3$ racines en étant de degré au plus $2$. C'est impossible, sauf si $P-Q=0$.`}],
x14:[
{v:tl([["$P$","$1$","$2$","$0$","$0$","$\\dots$"],["$Q$","$3$","$0$","$0$","$0$","$\\dots$"]]),t:R`Petit cas : $P=1+2X$ et $Q=3$. On écrit leurs coefficients, suivis de zéros sans fin.`},
{v:tl([["$P$","$1$","$2$","$0$","$0$","$\\dots$"],["$Q$","$3$","$0$","$0$","$0$","$\\dots$"],["$P+Q$",ok("$4$"),ok("$2$"),ok("$0$"),ok("$0$"),"$\\dots$"]]),t:R`Somme : on additionne chaque colonne. $P+Q=4+2X$.`},
{v:tl([["$c_0$",ok("$1\\times3=3$")],["$c_1$",ok("$1\\times0+2\\times3=6$")],["$c_2$",ok("$0$")]]),t:R`Produit : pour $c_k$, on prend tous les couples d'indices de somme $k$. $PQ=3+6X$. On n'a jamais eu à s'occuper des longueurs.`}],
x31:[
{v:tl([["$7X^3$","$2X^2$","$-X$","$5$"]]),t:R`On cherche la plus grande puissance dans $7X^3+2X^2-X+5$.`},
{v:tl([[ok("$7X^3$"),"$2X^2$","$-X$","$5$"]]),t:R`C'est $X^3$, et son coefficient $7$ est non nul. Degré : $3$. Coefficient dominant : $7$.`},
{v:tl([[ok("$1X^2$"),"$3X$","$-1$"]]),t:R`Dans $X^2+3X-1$, le coefficient de $X^2$ est $1$ : le polynôme est unitaire.`}],
x39:AN.W,
m41:[
{v:fa(["(X^2+1)","(3X^3-2)"]),t:R`**Première façon : les résultats sur les degrés.** Quel est le degré de ce produit ? Les facteurs sont de degrés $2$ et $3$.`},
{v:fa([ok("2+3=5")]),t:R`Le degré d'un produit est la somme des degrés : il vaut $5$. On n'a rien développé.`},
{v:fa(["(X+1)^3-X^3"]),t:R`**Deuxième façon : majorer, puis regarder un coefficient.** Les deux termes sont de degré $3$, donc le degré est au plus $3$.`},
{v:tl([["$X^3$","$3X^2$","$3X$","$1$"],["$-X^3$","$0$","$0$","$0$"],[ok("$0X^3$","no new"),ok("$3X^2$"),"$3X$","$1$"]]),t:R`Le coefficient de $X^3$ est $1-1=0$ : le degré est donc au plus $2$. Le coefficient de $X^2$ est $3\neq0$ : le degré est exactement $2$.`},
{v:fa([ok("3X^2","on new"),"+3X+1"]),t:R`**Troisième façon : trouver le monôme dominant.** Ici c'est $3X^2$ : il donne à la fois le degré, $2$, et le coefficient dominant, $3$.`}],
pR16:[
{v:tl([["$a_k$","$b_k$"],["$\\lambda$","$\\mu$"]]),t:R`L'idée : un polynôme est entièrement décrit par ses coefficients, et les coefficients sont des nombres. Chaque règle à vérifier devient donc une règle sur des nombres.`},
{v:fa([ok("\\lambda(a_k+b_k)=\\lambda a_k+\\lambda b_k")]),t:R`Par exemple, dans $\K$, on a le droit de distribuer. C'est vrai pour chaque $k$, donc dans chaque colonne.`},
{v:fa([ok("\\lambda(P+Q)=\\lambda P+\\lambda Q")]),t:R`Tous les coefficients sont égaux, donc les polynômes sont égaux (propriété~\ref{e:R4}). On recommence pour les trois autres règles.`}],
pR36:[
{v:tl([["$P$","$a_0$","$a_1X$","$\\dots$","$a_nX^n$"],["$Q$","$b_0$","$b_1X$","$\\dots$","$b_nX^n$"]]),t:R`On appelle $n$ le plus grand des deux degrés. On peut alors écrire $P$ et $Q$ sur la même longueur, avec des zéros si besoin.`},
{v:tl([["$P$","$a_0$","$a_1X$","$\\dots$","$a_nX^n$",ok("$0$","no new")],["$Q$","$b_0$","$b_1X$","$\\dots$","$b_nX^n$",ok("$0$","no new")]]),t:R`Après le rang $n$, il n'y a que des zéros des deux côtés. La somme n'a donc rien après $X^n$ : $\deg(P+Q)\leqslant n$.`},
{v:tl([["$P$","$\\dots$",ok("$a_n\\neq0$")],["$Q$","$\\dots$",ok("$b_n=0$","no new")]]),t:R`Si les degrés sont différents, un seul des deux polynômes atteint le degré $n$. L'un des nombres $a_n$, $b_n$ est nul, l'autre non.`},
{v:fa([ok("a_n+b_n\\neq0")]),t:R`Zéro plus un nombre non nul donne un nombre non nul. Le terme en $X^n$ est donc là, et $\deg(P+Q)=n$.`}],
pR37:[
{v:tl([["$i$","$0$","$1$","$2$","$3$"],["$a_i$","$a_0$","$a_1$","$a_2$",["$0$","no"]],["$b_{3-i}$",["$0$","no"],["$0$","no"],"$b_1$","$b_0$"]]),t:R`Petit cas : $\deg P=2$ et $\deg Q=1$. On cherche $c_3$. On écrit $a_i$ au-dessus de $b_{3-i}$, puis on multiplie chaque colonne.`},
{v:tl([["$i$","$0$","$1$","$2$","$3$"],["$a_i$","$a_0$","$a_1$",["$a_2$","on"],["$0$","no"]],["$b_{3-i}$",["$0$","no"],["$0$","no"],["$b_1$","on"],"$b_0$"],["$=$",ok("$0$","no new"),ok("$0$","no new"),ok("$a_2b_1$"),ok("$0$","no new")]]),t:R`Toutes les colonnes contiennent un zéro, sauf une. Il reste $c_3=a_2b_1$, produit de deux nombres non nuls : $c_3\neq0$.`},
{v:tl([["$i$","$0$","$1$","$2$","$3$","$4$"],["$a_i$","$a_0$","$a_1$","$a_2$",["$0$","no"],["$0$","no"]],["$b_{4-i}$",["$0$","no"],["$0$","no"],["$0$","no"],"$b_1$","$b_0$"],["$=$",ok("$0$","no new"),ok("$0$","no new"),ok("$0$","no new"),ok("$0$","no new"),ok("$0$","no new")]]),t:R`Pour $c_4$, il y a un zéro dans toutes les colonnes : $c_4=0$. Le degré est donc exactement $3=2+1$.`},
{v:fa([ok("c_{m+n}=a_mb_n\\neq0")]),t:R`Avec des degrés $m$ et $n$ quelconques, c'est le même dessin : au rang $m+n$ une seule colonne survit, et après il n'y a que des zéros.`}]
});
Object.assign(W,{
R2:{t:"Fabrique ton polynôme",l:{a:4},v:{a:[5,-2,0,4]},f:s=>`\\[P=${pf(s.a)}\\]`},
R5e:{t:"Évalue P en un nombre",x:["x",-5,5],v:{x:[1]},f:s=>{const x=s.x[0];return`\\[\\begin{aligned}P(${x})&=3\\times${par(x)}^2+4\\times${par(x)}+1\\\\&=${3*x*x}${4*x<0?"":"+"}${4*x}+1\\\\&=${3*x*x+4*x+1}\\end{aligned}\\]`}},
R7:{t:"Mets des coefficients à zéro et compte les termes",l:{a:4},v:{a:[1,-2,0,5]},f:s=>{const n=s.a.filter(x=>x).length;return`\\[${pf(s.a)}\\]`+["Aucun terme non nul : c'est le polynôme nul.","Un seul terme non nul : **monôme**.","Deux termes non nuls : **binôme**.","Trois termes non nuls : **trinôme**.","Quatre termes non nuls."][n]}},
R10:{t:"Change P et Q",l:{P:3,Q:3},v:{P:[1,2,3],Q:[4,-1,0]},f:s=>{const r=s.P.map((x,i)=>x+s.Q[i]);return s.P.map((x,i)=>`$${x}+${par(s.Q[i])}=${r[i]}$`).join(", puis ")+`.\\[P+Q=${pf(r)}\\]`}},
R12:{t:"Change P et Q",l:{P:3,Q:2},v:{P:[1,2,3],Q:[4,5]},f:s=>{const c=mul(s.P,s.Q);return`\\[\\begin{aligned}${c.map((x,k)=>{const l=[];s.P.forEach((p,i)=>{if(k-i>=0&&k-i<2)l.push(par(p)+"\\times"+par(s.Q[k-i]))});return`c_${k}&=${l.join("+")}=${x}`}).join("\\\\")}\\end{aligned}\\]\\[PQ=${pf(c)}\\]`}},
R28:{t:"Change les coefficients et regarde le degré",l:{a:4},v:{a:[5,0,4,0]},f:s=>`\\[P=${pf(s.a)}\\]\\[\\deg(P)=${dt(s.a)}\\]`},
R34:{t:"Choisis P, on le normalise",l:{a:3},v:{a:[4,-6,2]},f:s=>{const d=dg(s.a);if(d<0)return"Le polynôme nul ne peut pas être normalisé.";const L=s.a[d],q=n=>{let a=Math.abs(n),b=Math.abs(L),x=a,y=b;while(y)[x,y]=[y,x%y];a/=x;b/=x;return b==1?a:`\\frac{${a}}{${b}}`};let o="";for(let k=d;k>=0;k--){if(!s.a[k])continue;const c=q(s.a[k]),x=k?k>1?"X^"+k:"X":"";o+=(o?s.a[k]*L<0?"-":"+":"")+(c===1&&k?"":c)+x}return`Coefficient dominant : $${L}$. On divise tout par $${L}$ :\\[${o}\\]`}},
R36:{t:"Essaie de faire baisser le degré",l:{P:3,Q:3},v:{P:[1,1,2],Q:[-5,0,3]},f:s=>{const r=s.P.map((x,i)=>x+s.Q[i]),m=Math.max(dg(s.P),dg(s.Q)),e=dg(r)==m;return`\\[P+Q=${pf(r)}\\]$\\deg(P)=${dt(s.P)}$, $\\deg(Q)=${dt(s.Q)}$ et $\\deg(P+Q)=${dt(r)}$. `+(e?"Le degré n'a pas baissé.":"**Le degré a baissé** : les coefficients dominants sont opposés.")}},
R37:{t:"Change P et Q",l:{P:3,Q:3},v:{P:[1,2,3],Q:[4,5,0]},f:s=>`\\[PQ=${pf(mul(s.P,s.Q))}\\]\\[\\deg(PQ)=${dt(mul(s.P,s.Q))}\\]$\\deg(P)=${dt(s.P)}$ et $\\deg(Q)=${dt(s.Q)}$ : additionne-les pour vérifier.`},
R129:{t:"Déplace les racines",x:["racine",-3,3],v:{x:[-2,-1,1,3]},g:1,f:s=>`\\[P=${s.x.map(r=>r?`(X${r<0?"+":"-"}${Math.abs(r)})`:"X").join("")}\\]Si deux racines sont au même endroit, la racine est double et le facteur apparaît deux fois.`},
R135:{t:"Déplace les racines et compare",x:["racine",-3,3],v:{x:[-2,-1,1,3]},g:1,f:s=>{const p=s.x.reduce((a,r)=>mul(a,[-r,1]),[1]);return`\\[${pf(p)}\\]Somme des racines : $${s.x.reduce((a,b)=>a+b)}$, et $-\\frac{a_3}{a_4}=${-p[3]||0}$.<p>Produit des racines : $${s.x.reduce((a,b)=>a*b)||0}$, et $(-1)^4\\frac{a_0}{a_4}=${p[0]||0}$.`}}
});
Object.assign(G,{
R10:[
[R`P+Q=\sum_{k=0}^{n}a_kX^k+\sum_{k=0}^{n}b_kX^k`,R`On remplace $P$ et $Q$ par leur écriture. Pour avoir la même borne $n$ dans les deux sommes, on complète le plus court avec des coefficients nuls.`],
[R`=\sum_{k=0}^{n}\z{\left(a_kX^k+b_kX^k\right)}`,R`Une somme ne dépend pas de l'ordre des termes. On met donc côte à côte les deux termes qui ont le même $k$, et les deux $\sum$ n'en font plus qu'un.`],
[R`=\sum_{k=0}^{n}\z{(a_k+b_k)}X^k`,R`Dans la parenthèse, $X^k$ est présent deux fois : on le met en facteur. C'est la même règle que $3x+5x=(3+5)x$. Le coefficient de $X^k$ dans $P+Q$ est donc $a_k+b_k$.`]],
R12:[
[R`PQ=\Bigl(\sum_{\z{i}=0}^{n}a_iX^i\Bigr)\Bigl(\sum_{\z{j}=0}^{m}b_jX^j\Bigr)`,R`On écrit les deux polynômes avec **deux lettres différentes**, $i$ et $j$. Avec la même lettre, on ne multiplierait que $a_0$ par $b_0$, $a_1$ par $b_1$… et on oublierait tous les autres produits.`],
[R`=\sum_{i=0}^{n}\z{\sum_{j=0}^{m}}(a_iX^i)(b_jX^j)`,R`On développe : chaque terme du premier facteur multiplie chaque terme du second. Le double $\sum$ veut dire « pour chaque $i$, on parcourt tous les $j$ ». Il y a $(n+1)(m+1)$ produits.`],
[R`=\sum_{i=0}^{n}\sum_{j=0}^{m}a_ib_j\,\z{X^{i+j}}`,R`On range chaque produit : les nombres devant, puis $X^i\times X^j=X^{i+j}$, car multiplier des puissances revient à ajouter les exposants.`],
[R`=\sum_{k=0}^{n+m}\z{\Bigl(\sum_{i+j=k}a_ib_j\Bigr)}X^k`,R`Plusieurs produits donnent la même puissance. On regroupe tous ceux pour lesquels $i+j=k$. L'exposant $k$ va de $0+0=0$ jusqu'à $n+m$, quand $i$ et $j$ sont au maximum.`],
[R`c_k=\sum_{i=0}^{k}a_i\,b_{\z{k-i}}`,R`La parenthèse est le coefficient $c_k$. Si $i+j=k$, alors $j=k-i$ : connaître $i$ suffit. Comme il faut $j\geqslant0$, $i$ ne dépasse pas $k$. Les coefficients qui n'existent pas dans $P$ ou $Q$ valent $0$.`],
[R`=a_0b_k+a_1b_{k-1}+\dots+a_kb_0`,R`On écrit la somme en entier. Pour vérifier qu'on ne s'est pas trompé, il suffit d'additionner les deux indices de chaque terme : on doit toujours trouver $k$.`]],
R15:[
[R`\lambda P+\mu Q=\lambda\sum_{k=0}^{n}a_kX^k+\mu\sum_{k=0}^{n}b_kX^k`,R`On remplace $P$ et $Q$ par leur écriture, sur la même longueur.`],
[R`=\sum_{k=0}^{n}\z{\lambda a_k}X^k+\sum_{k=0}^{n}\z{\mu b_k}X^k`,R`$\lambda$ et $\mu$ ne dépendent pas de $k$. On peut donc les faire entrer dans la somme : multiplier une somme, c'est multiplier chacun de ses termes.`],
[R`=\sum_{k=0}^{n}\z{(\lambda a_k+\mu b_k)}X^k`,R`On regroupe les deux termes qui ont le même $k$, puis on met $X^k$ en facteur.`]],
R16:[
[R`\lambda(P+Q)=\lambda\sum_{k=0}^{n}(a_k+b_k)X^k`,R`On vérifie la première règle : $\lambda(P+Q)=\lambda P+\lambda Q$. On part du membre de gauche et on utilise la définition de la somme.`],
[R`=\sum_{k=0}^{n}\z{\lambda(a_k+b_k)}X^k`,R`Par définition, multiplier un polynôme par $\lambda$, c'est multiplier chaque coefficient par $\lambda$.`],
[R`=\sum_{k=0}^{n}\z{(\lambda a_k+\lambda b_k)}X^k`,R`Voici le cœur de la preuve : $\lambda$, $a_k$ et $b_k$ sont des **nombres**. On a donc le droit de distribuer, comme d'habitude dans $\K$.`],
[R`=\sum_{k=0}^{n}\lambda a_kX^k+\sum_{k=0}^{n}\lambda b_kX^k`,R`On sépare la somme en deux.`],
[R`=\lambda P+\lambda Q`,R`On reconnaît $\lambda P$ et $\lambda Q$. Les trois autres règles se prouvent de la même façon : on écrit les coefficients, on utilise la règle sur les nombres, on reconnaît le résultat.`]],
R34:[
[R`P=a_nX^n+a_{n-1}X^{n-1}+\dots+a_0`,R`$P$ est non nul, de degré $n$. Son coefficient dominant est $a_n$, et $a_n\neq0$ par définition du degré.`],
[R`\z{\frac{1}{a_n}}P=\frac{a_n}{a_n}X^n+\frac{a_{n-1}}{a_n}X^{n-1}+\dots+\frac{a_0}{a_n}`,R`On a le droit de diviser par $a_n$ parce qu'il est non nul. On divise **tous** les coefficients.`],
[R`=\z{1}\,X^n+\frac{a_{n-1}}{a_n}X^{n-1}+\dots+\frac{a_0}{a_n}`,R`$\dfrac{a_n}{a_n}=1$ : le nouveau coefficient dominant vaut $1$, donc le polynôme est unitaire. Son degré est toujours $n$.`]],
R38:[
[R`\lambda P=\lambda a_nX^n+\dots+\lambda a_0`,R`On suppose $P\neq0$, de degré $n$, donc $a_n\neq0$. On multiplie chaque coefficient par $\lambda$.`],
[R`\lambda\neq0\ \text{et}\ a_n\neq0\implies\z{\lambda a_n\neq0}`,R`Un produit de deux nombres non nuls n'est jamais nul. Le terme en $X^n$ est donc toujours là, et aucun terme plus haut n'est apparu : $\deg(\lambda P)=n$.`],
[R`\lambda=0\implies\lambda P=0`,R`Tous les coefficients deviennent nuls. On obtient le polynôme nul, dont le degré est $-\infty$ par convention.`]],
R36:[
[R`n=\max(\deg P,\deg Q)`,R`On appelle $n$ le plus grand des deux degrés. On suppose que $P$ et $Q$ ne sont pas nuls tous les deux, pour que $n$ soit bien un entier. Si $P=Q=0$, les deux membres valent $-\infty$.`],
[R`P=\sum_{k=0}^{n}a_kX^k,\quad Q=\sum_{k=0}^{n}b_kX^k`,R`Aucun des deux ne dépasse le degré $n$ : on peut les écrire tous les deux jusqu'à $n$. Le plus court reçoit des coefficients nuls à la fin.`],
[R`P+Q=\sum_{k=0}^{n}\z{(a_k+b_k)}X^k`,R`On additionne les coefficients de même degré. C'est la définition de la somme.`],
[R`\deg(P+Q)\leqslant n`,R`La somme s'arrête à $X^n$ : il n'y a rien au-delà. On écrit $\leqslant$ et pas $=$, car le dernier coefficient $a_n+b_n$ pourrait être nul.`],
[R`\deg P<\deg Q\implies \z{a_n=0}\ \text{et}\ \z{b_n\neq0}`,R`Supposons maintenant les degrés différents, par exemple $\deg P<\deg Q$. Alors $n=\deg Q$. $P$ s'arrête avant $n$, donc $a_n=0$. $b_n$ est le coefficient dominant de $Q$, donc $b_n\neq0$.`],
[R`a_n+b_n=0+b_n=b_n\neq0`,R`Le coefficient de $X^n$ dans la somme est non nul : le terme en $X^n$ ne peut pas disparaître.`],
[R`\deg(P+Q)=n=\max(\deg P,\deg Q)`,R`Le degré est au plus $n$, et le coefficient de $X^n$ est non nul : c'est exactement $n$. Si c'est $\deg Q<\deg P$, on échange les rôles de $P$ et $Q$.`]],
R37:[
[R`m=\deg P,\qquad n=\deg Q`,R`On suppose $P$ et $Q$ non nuls. Leurs coefficients dominants sont $a_m\neq0$ et $b_n\neq0$. De plus $a_i=0$ dès que $i>m$, et $b_j=0$ dès que $j>n$. Tout va reposer sur ces zéros.`],
[R`c_k=\sum_{i=0}^{k}a_ib_{k-i}`,R`C'est le coefficient de $X^k$ dans $PQ$ (définition~\ref{e:R12}). On veut montrer deux choses : $c_k=0$ si $k>m+n$, et $c_{m+n}\neq0$.`],
[R`c_k=\z{\sum_{i=0}^{m}}a_ib_{k-i}+\z{\sum_{i=m+1}^{k}}a_ib_{k-i}`,R`Prenons $k>m+n$. On coupe la somme en deux au rang $m$, là où les coefficients de $P$ s'arrêtent. Couper une somme ne change pas sa valeur.`],
[R`i\leqslant m\implies k-i\geqslant k-m>n`,R`Dans le premier morceau, $i\leqslant m$. Comme $k>m+n$, on a $k-m>n$, donc l'indice $k-i$ dépasse $n$. Alors $b_{k-i}=0$ : tout le premier morceau est nul.`],
[R`i\geqslant m+1\implies a_i=0`,R`Dans le second morceau, $i$ dépasse le degré de $P$, donc $a_i=0$ : tout le second morceau est nul aussi.`],
[R`c_k=0+0=0\quad\text{si }k>m+n`,R`Il n'y a donc aucun terme au-delà de $X^{m+n}$ : $\deg(PQ)\leqslant m+n$. Il reste à voir si le terme en $X^{m+n}$ est vraiment là.`],
[R`\begin{aligned}c_{m+n}&=\sum_{i<m}a_ib_{m+n-i}+\z{a_mb_n}\\&\quad+\sum_{i>m}a_ib_{m+n-i}\end{aligned}`,R`On prend $k=m+n$ et on met à part le terme $i=m$. Son second indice est $m+n-m=n$ : c'est donc $a_mb_n$.`],
[R`i<m\implies m+n-i>n`,R`Dans la première somme, l'indice de $b$ dépasse $n$ : ces termes sont nuls. Dans la dernière somme, $i>m$, donc $a_i=0$ : ces termes sont nuls aussi.`],
[R`c_{m+n}=a_mb_n\neq0`,R`Un seul terme a survécu. C'est un produit de deux nombres non nuls de $\K$, donc il est non nul.`],
[R`\deg(PQ)=m+n`,R`Rien au-delà de $m+n$, et un coefficient non nul au rang $m+n$ : le degré est exactement $m+n$. Si $P$ ou $Q$ est nul, $PQ=0$ et les deux membres valent $-\infty$.`]],
R40e:[
[R`\deg(P_1P_2)=\deg(P_1)+\deg(P_2)`,R`Avec deux polynômes, c'est exactement le théorème~\ref{e:R37}.`],
[R`\deg(\z{(P_1P_2)}P_3)=\deg(P_1P_2)+\deg(P_3)`,R`Avec trois polynômes, on considère $P_1P_2$ comme un seul polynôme et on applique encore le théorème~\ref{e:R37}.`],
[R`=\deg(P_1)+\deg(P_2)+\deg(P_3)`,R`On remplace $\deg(P_1P_2)$ grâce à la première ligne. On continue ainsi, un facteur de plus à chaque fois : c'est cela, « par récurrence ».`],
[R`\deg\Bigl(\prod_{k=1}^{p}(X-\alpha_k)\Bigr)=\sum_{k=1}^{p}1=p`,R`Chaque facteur $X-\alpha_k$ est de degré $1$. On additionne $p$ fois le nombre $1$, ce qui fait $p$.`]],
R46:[
[R`PQ=0\implies\deg(PQ)=-\infty`,R`On suppose $PQ=0$. Le degré du polynôme nul est $-\infty$ par convention.`],
[R`\deg(P)+\deg(Q)=-\infty`,R`On remplace $\deg(PQ)$ par $\deg(P)+\deg(Q)$ grâce au théorème~\ref{e:R37}.`],
[R`\deg(P)=-\infty\ \text{ou}\ \deg(Q)=-\infty`,R`Si les deux degrés étaient des entiers, leur somme serait un entier, pas $-\infty$. L'un des deux n'est donc pas un entier.`],
[R`P=0\ \text{ou}\ Q=0`,R`Le seul polynôme de degré $-\infty$ est le polynôme nul. Dans l'autre sens, si $P=0$ ou $Q=0$, le produit est évidemment nul.`]],
R48:[
[R`PR=QR`,R`C'est l'hypothèse, avec $R\neq0$. Attention : on ne « divise » pas par $R$, car la division n'est pas toujours possible dans $\K[X]$.`],
[R`PR\z{-QR}=0`,R`On soustrait $QR$ des deux côtés.`],
[R`\z{(P-Q)}R=0`,R`On met $R$ en facteur : c'est la distributivité, lue de droite à gauche.`],
[R`P-Q=0\ \text{ou}\ R=0`,R`Un produit est nul, donc l'un des facteurs est nul : c'est l'intégrité de $\K[X]$ (théorème~\ref{e:R46}).`],
[R`P=Q`,R`$R=0$ est exclu par l'hypothèse. Il reste $P-Q=0$, c'est-à-dire $P=Q$.`]],
R111:[
[R`P=\sum_{i=1}^{n}y_iL_i`,R`**Existence.** On propose ce polynôme et on vérifie qu'il convient.`],
[R`P(\z{x_j})=\sum_{i=1}^{n}y_i\,L_i(\z{x_j})`,R`On l'évalue en un point $x_j$. On prend une autre lettre, $j$, car $i$ est déjà utilisé par la somme.`],
[R`=y_j\,\z{L_j(x_j)}+\sum_{i\neq j}y_i\,\z{L_i(x_j)}`,R`On met à part le terme $i=j$, car il ne se comporte pas comme les autres.`],
[R`=y_j\times1+\sum_{i\neq j}y_i\times0`,R`C'est la propriété fondamentale : $L_j$ vaut $1$ en son propre point $x_j$, et les autres $L_i$ valent $0$ en $x_j$.`],
[R`P(x_j)=y_j`,R`Tous les termes sauf un ont disparu : $P$ prend la bonne valeur en chaque point.`],
[R`\deg(P)\leqslant n-1`,R`Chaque $L_i$ est de degré $n-1$. Une somme de polynômes de degré $n-1$, multipliés par des nombres, ne dépasse pas ce degré.`],
[R`(P-Q)(x_i)=y_i-y_i=0`,R`**Unicité.** Supposons que $Q$ convienne aussi. En chacun des $n$ points, $P$ et $Q$ prennent la même valeur $y_i$. Donc $P-Q$ a $n$ racines distinctes.`],
[R`\deg(P-Q)\leqslant n-1<n`,R`Un polynôme non nul n'a jamais plus de racines que son degré. Ici, il y a $n$ racines pour un degré au plus $n-1$ : ce n'est possible que si $P-Q=0$.`],
[R`P=Q`,R`Il n'y a donc qu'un seul polynôme qui convient.`]],
R135:[
[R`P=a_n(X-\alpha_1)(X-\alpha_2)\cdots(X-\alpha_n)`,R`On part de la forme factorisée. On va développer et regarder seulement deux coefficients : celui de $X^{n-1}$ et celui sans $X$.`],
[R`\underbrace{X\cdots X}_{n-1\text{ fois}}\times\z{(-\alpha_i)}`,R`Développer, c'est choisir dans chaque facteur soit $X$, soit $-\alpha_i$. Pour obtenir $X^{n-1}$, il faut $n-1$ fois $X$, donc une seule fois $-\alpha_i$.`],
[R`-\alpha_1-\alpha_2-\dots-\alpha_n=-\sum_{i=1}^{n}\alpha_i`,R`Ce facteur peut être le premier, le deuxième… ou le $n$-ième : cela fait $n$ choix. On additionne tous ces termes, puis on sort le signe $-$.`],
[R`a_{n-1}=\z{a_n}\times\Bigl(-\sum_{i=1}^{n}\alpha_i\Bigr)`,R`On n'oublie pas le $a_n$ placé devant tout le produit. Dans la forme développée, le coefficient de $X^{n-1}$ s'appelle $a_{n-1}$. Deux polynômes égaux ont les mêmes coefficients : on identifie.`],
[R`\sum_{i=1}^{n}\alpha_i=-\frac{a_{n-1}}{a_n}`,R`On divise par $a_n$, qui est non nul car c'est le coefficient dominant, puis on change le signe des deux côtés. Première formule prouvée.`],
[R`(-\alpha_1)(-\alpha_2)\cdots(-\alpha_n)`,R`Pour le terme sans $X$, il ne faut jamais choisir $X$ : on prend $-\alpha_i$ dans tous les facteurs. Il n'y a qu'une seule façon.`],
[R`=\z{(-1)^n}\,\alpha_1\alpha_2\cdots\alpha_n`,R`Chaque $-\alpha_i$ s'écrit $(-1)\times\alpha_i$. On rassemble les $n$ facteurs $-1$ : cela fait $(-1)^n$, soit $+1$ si $n$ est pair et $-1$ si $n$ est impair.`],
[R`a_0=a_n(-1)^n\prod_{i=1}^{n}\alpha_i`,R`On identifie le coefficient sans $X$, toujours avec le facteur $a_n$ devant.`],
[R`\prod_{i=1}^{n}\alpha_i=(-1)^n\frac{a_0}{a_n}`,R`On divise par $a_n$, puis on multiplie par $(-1)^n$. À droite, $(-1)^n\times(-1)^n=(-1)^{2n}=1$, car $2n$ est pair. Seconde formule prouvée.`]],
R140:[
[R`P=a_n\prod_{i=1}^{n}(X-\alpha_i)`,R`On développe : dans chacun des $n$ facteurs, on choisit $X$ ou $-\alpha_i$.`],
[R`i_1<i_2<\dots<i_k`,R`Supposons qu'on choisisse $-\alpha$ dans $k$ facteurs exactement. On note leurs numéros du plus petit au plus grand : ainsi, chaque choix n'est compté qu'une fois.`],
[R`X^{\z{n-k}}\,(-\alpha_{i_1})\cdots(-\alpha_{i_k})`,R`Dans les $n-k$ autres facteurs, on a pris $X$. Ce choix donne donc un terme en $X^{n-k}$.`],
[R`=\z{(-1)^k}\,\alpha_{i_1}\cdots\alpha_{i_k}\,X^{n-k}`,R`On sort les $k$ signes $-$ : cela fait $(-1)^k$.`],
[R`(-1)^k\Bigl(\sum_{i_1<\dots<i_k}\alpha_{i_1}\cdots\alpha_{i_k}\Bigr)X^{n-k}`,R`On additionne tous les choix possibles de $k$ facteurs. $(-1)^k$ et $X^{n-k}$ sont les mêmes pour tous : on les met en facteur.`],
[R`=(-1)^k\,\z{\sigma_k}\,X^{n-k}`,R`La parenthèse est exactement la définition de $\sigma_k$.`],
[R`a_{n-k}=a_n(-1)^k\sigma_k`,R`Dans la forme développée de $P$, le coefficient de $X^{n-k}$ s'appelle $a_{n-k}$. On identifie, sans oublier le $a_n$ placé devant.`],
[R`\sigma_k=(-1)^k\frac{a_{n-k}}{a_n}`,R`On divise par $a_n\neq0$ et on multiplie par $(-1)^k$, puisque $(-1)^k\times(-1)^k=1$.`]]
});

Object.assign(LE,{
R2:[
[R`a_0+a_1X+a_2X^2+\dots+a_nX^n`,R`C'est une expression, pas une équation : il n'y a rien à résoudre. On additionne des termes, et chaque terme est un nombre multiplié par une puissance de $X$.`],
[R`n\in\N`,R`$n$ est un entier naturel : les exposants sont $0,1,2,\dots,n$. Il n'y a jamais d'exposant négatif ni de fraction en exposant. $\frac1X$ et $\sqrt X$ ne sont donc pas des polynômes.`],
[R`(a_0,a_1,\dots,a_n)\in\K^{n+1}`,R`C'est la liste des coefficients, rangés dans l'ordre. De $0$ à $n$, il y a $n+1$ numéros : voilà d'où vient le $n+1$. $\K$ indique où l'on choisit ces nombres, $\R$ ou $\C$.`],
[R`a_k`,R`Le petit numéro $k$ dit devant quelle puissance se trouve le nombre : $a_k$ est devant $X^k$. Dans $5-2X+4X^3$, on a $a_1=-2$, et $a_2=0$ même si on ne l'écrit pas.`],
[R`\sum_{k=0}^{n}a_kX^k`,R`C'est la même expression en plus court. On remplace $k$ par $0$, puis $1$, jusqu'à $n$, et on additionne. Pour $k=0$, on obtient $a_0X^0=a_0$, car $X^0=1$ : c'est pour cela que le terme sans $X$ entre aussi dans la somme.`],
[R`\K[X]`,R`Ce symbole désigne l'ensemble de **tous** les polynômes à coefficients dans $\K$, quel que soit leur nombre de termes. Écrire $P\in\K[X]$ veut dire : « $P$ est un polynôme ».`]],
R4:[
[R`P=\sum_{k=0}^{n}a_kX^k,\quad Q=\sum_{k=0}^{n}b_kX^k`,R`On utilise le même $n$ pour les deux. C'est toujours possible : on complète le plus court avec des coefficients nuls.`],
[R`P=Q\implies a_k=b_k`,R`Premier sens : si deux polynômes sont égaux, on a le droit d'égaler les coefficients un par un. C'est ce qu'on appelle « identifier ».`],
[R`a_k=b_k\implies P=Q`,R`Second sens : pour prouver que deux polynômes sont égaux, il suffit de comparer leurs coefficients.`],
[R`\forall k\in\intn{0}{n}`,R`Il faut que l'égalité soit vraie pour **tous** les $k$. Une seule égalité entre polynômes donne donc $n+1$ égalités entre nombres. C'est ce qui rend l'identification si utile : une ligne devient un système entier.`]],
R6:[
[R`a_0=a_1=a_2=\dots=0`,R`Polynôme nul : **tous** les coefficients sont nuls. Il ne faut pas confondre avec un polynôme qui s'annule en un point : $X-1$ vaut $0$ en $1$, mais ce n'est pas le polynôme nul.`],
[R`\lambda X^0`,R`Polynôme constant : seul le terme sans $X$ peut être non nul. Comme $X^0=1$, il s'écrit simplement $\lambda$. Avec $\lambda=0$, on retrouve le polynôme nul, qui est donc lui aussi constant.`],
[R`\lambda\ \longleftrightarrow\ \lambda X^0`,R`Le nombre $\lambda$ et le polynôme $\lambda X^0$ sont deux objets différents, mais ils s'additionnent et se multiplient de la même façon. On décide donc de ne plus les distinguer.`],
[R`\K\subset\K[X]`,R`Conséquence : tout nombre peut être vu comme un polynôme. C'est ce qui permet d'écrire $X+3$, où l'on additionne le polynôme $X$ et le nombre $3$.`]],
R28:[
[R`\{k\in\N : a_k\neq0\}`,R`On lit : « l'ensemble des numéros $k$ dont le coefficient n'est pas nul ». Pour $5+4X^2$, c'est $\{0,2\}$.`],
[R`P\neq0`,R`On suppose $P$ non nul, donc au moins un coefficient n'est pas nul : cet ensemble n'est pas vide.`],
[R`a_k=0\ \text{à partir d'un certain rang}`,R`Un polynôme n'a qu'un nombre fini de termes. Les numéros de l'ensemble ne peuvent donc pas être aussi grands qu'on veut : l'ensemble est majoré.`],
[R`\deg(P)=\max\{k\in\N : a_k\neq0\}`,R`Un ensemble d'entiers naturels, non vide et majoré, a toujours un plus grand élément. Les deux lignes précédentes servaient donc à prouver que ce maximum existe. C'est lui qu'on appelle degré.`],
[R`\deg(0)=-\infty`,R`Pour le polynôme nul, l'ensemble est vide : il n'a pas de maximum, et il faut une convention. On choisit $-\infty$ pour que la formule $\deg(PQ)=\deg(P)+\deg(Q)$ reste vraie : si $P=0$, alors $PQ=0$, et $-\infty+\deg(Q)=-\infty$.`]],
R29:[
[R`P\neq0,\quad n=\deg(P)`,R`$P$ doit être non nul : sinon son degré n'est pas un entier et il n'y a pas de dernier terme.`],
[R`a_n`,R`Le coefficient dominant est le nombre placé devant $X^n$, la plus grande puissance présente. C'est un nombre seul, sans le $X^n$.`],
[R`a_n\neq0`,R`Il n'est jamais nul, par définition du degré. On utilise ce fait sans arrêt : c'est lui qui permet de diviser par $a_n$.`],
[R`a_n=1`,R`Dans ce cas, $P$ est unitaire. Attention, dans $X^2+3X-1$, on ne voit aucun nombre devant $X^2$ : c'est bien $1$, pas $0$.`]],
R33e:[
[R`P=\sum_{k=0}^{n}a_kX^k`,R`Cette écriture dit seulement que $P$ s'arrête **au plus tard** à $X^n$. Elle ne dit pas que le dernier terme est vraiment là.`],
[R`a_n\ \text{peut être nul}`,R`Si $a_n=0$, le terme $a_nX^n$ disparaît et le degré est plus petit que $n$. D'où $\deg(P)\leqslant n$, avec $\leqslant$ et pas $=$.`],
[R`a_n\neq0\iff\deg(P)=n`,R`Le degré vaut exactement $n$ quand le dernier coefficient n'est pas nul. Dans une copie, on précise donc : « avec $a_n\neq0$ ».`]],
R111:[
[R`x_1,\dots,x_n\ \text{distincts}`,R`Ce sont les abscisses des points. Elles doivent être toutes différentes : les $L_i$ contiennent des divisions par $x_i-x_k$, et une courbe de fonction ne peut pas avoir deux hauteurs au même endroit.`],
[R`y_1,\dots,y_n\in\K`,R`Ce sont les hauteurs voulues. Elles sont quelconques : elles peuvent être égales, ou nulles.`],
[R`P(x_i)=y_i`,R`La courbe de $P$ doit passer par chaque point $(x_i,y_i)$.`],
[R`P\in\K_{n-1}[X]`,R`Le degré est au plus $n-1$ : un de moins que le nombre de points. Par deux points, il passe une droite (degré au plus $1$). Par trois points, une parabole ou une droite (degré au plus $2$).`],
[R`y_1L_1+\dots+y_nL_n`,R`Le théorème dit deux choses : ce polynôme convient, et c'est **le seul** de degré au plus $n-1$. Avec un degré plus grand, il y en aurait d'autres.`]],
R129:[
[R`P=\lambda\prod_{i=1}^{n}(X-\alpha_i)`,R`Le symbole $\prod$ est comme $\sum$, mais on multiplie au lieu d'additionner :\[\lambda(X-\alpha_1)(X-\alpha_2)\cdots(X-\alpha_n)\]`],
[R`X-\alpha_i`,R`Chaque facteur est de degré $1$ et s'annule en $\alpha_i$ : les $\alpha_i$ sont donc des racines de $P$. S'il y a $n$ facteurs, le degré de $P$ est $n$.`],
[R`\lambda\neq0`,R`En développant, le terme en $X^n$ est $\lambda X^n$ : $\lambda$ est le coefficient dominant. S'il était nul, $P$ serait le polynôme nul.`],
[R`\alpha_1,\dots,\alpha_n`,R`L'énoncé ne dit pas « distincts » : le même nombre peut revenir plusieurs fois. $(X-2)(X-2)(X-5)$ est scindé, avec $2$ comme racine double.`],
[R`\text{sur }\K`,R`Les $\alpha_i$ doivent être dans $\K$. Le même polynôme peut donc être scindé sur $\C$ mais pas sur $\R$ : il faut toujours dire sur quel ensemble.`]],
R140:[
[R`\sigma_1=\alpha_1+\alpha_2+\dots+\alpha_n`,R`Pour $k=1$, on prend les racines une par une et on additionne : c'est leur somme.`],
[R`\sigma_2=\sum_{i_1<i_2}\alpha_{i_1}\alpha_{i_2}`,R`Pour $k=2$, on fait tous les produits de deux racines, puis on additionne. La condition $i_1<i_2$ évite de compter à la fois $\alpha_1\alpha_2$ et $\alpha_2\alpha_1$, qui sont le même produit.`],
[R`\sigma_k=\sum_{i_1<\dots<i_k}\alpha_{i_1}\cdots\alpha_{i_k}`,R`Même idée avec $k$ racines : on en choisit $k$, on les multiplie, et on recommence pour tous les choix possibles.`],
[R`\sigma_n=\alpha_1\alpha_2\cdots\alpha_n`,R`Pour $k=n$, on les prend toutes : il n'y a qu'un seul choix, c'est leur produit.`],
[R`\sigma_k=(-1)^k\,\frac{a_{n-k}}{a_n}`,R`Les numéros se complètent : $\sigma_k$ va avec le coefficient $a_{n-k}$. La somme $\sigma_1$ se lit donc juste après le terme dominant, et le produit $\sigma_n$ se lit sur $a_0$.`]]
});
Object.assign(TX,{
R7:R`On compte seulement les termes **non nuls**. $5X^3$ en a un : monôme. $5X^3-2X$ en a deux : binôme. $5X^3-2X+1$ en a trois : trinôme. Le nombre de termes n'a rien à voir avec le degré : $X^{100}$ est un monôme de degré $100$, et $1+X$ est un binôme de degré $1$.<p>Dans la définition, $\lambda\in\K^*$ veut dire $\lambda\neq0$ : le polynôme nul n'est donc pas un monôme.`,
R8e:R`Un nombre réel est un nombre complexe dont la partie imaginaire est nulle : $3=3+0i$. Un polynôme à coefficients réels a donc aussi des coefficients complexes. L'inverse est faux : $1+iX$ est dans $\C[X]$, mais pas dans $\R[X]$.<p>Cela sert tout le temps : pour étudier un polynôme réel, on a le droit de chercher ses racines dans $\C$.`,
R9e:R`C'est seulement du vocabulaire, à reconnaître sans l'apprendre par cœur. Les noms viennent de la géométrie : « quadratique » vient du carré et « cubique » du cube. L'arité compte les lettres différentes : dans $X^2+3XYZ+5X^2Y$, il y a $X$, $Y$ et $Z$, donc trois indéterminées.`,
R30e:R`Le coefficient dominant est le dernier coefficient non nul. Dans le polynôme nul, tous les coefficients sont nuls : ce « dernier non nul » n'existe pas.<p>En pratique, avant d'écrire « soit $a_n$ le coefficient dominant de $P$ », on traite d'abord le cas $P=0$ à part. C'est un oubli classique dans les preuves.`,
R32e:R`Si $P=\lambda$ avec $\lambda\neq0$, le seul coefficient non nul est $a_0$ : le plus grand indice est $0$, donc $\deg(P)=0$. À l'inverse, si $\deg(P)=0$, il ne reste que $a_0$, et $a_0\neq0$.<p>Les mots « non nuls » sont importants : le polynôme constant $0$ a pour degré $-\infty$, pas $0$.`,
R35e:R`Deux polynômes égaux ont les mêmes coefficients, donc le même dernier coefficient non nul, donc le même degré. L'inverse est faux : $X^2+1$ et $X^2+3$ ont le même degré sans être égaux.<p>On s'en sert surtout à l'envers : si les degrés sont différents, les polynômes sont différents. C'est un moyen rapide de prouver qu'une égalité est impossible.`,
x31:R`Dans $7X^3+2X^2-X+5$, la plus grande puissance qui a un coefficient non nul est $X^3$ : le degré est $3$, et le nombre devant est $7$. Dans $X^2+3X-1$, la plus grande puissance est $X^2$, et le nombre devant est $1$, qu'on n'écrit pas : le polynôme est unitaire.`
});
for(const k in TX)delete AN[k];
// Tri : on retire les exemples qui répètent le calcul général
for(const k of["pR16","pR36","R46","R16","R40e"])delete AN[k];
AN.R37=AN.R37.slice(0,3);AN.R135=AN.R135.slice(0,6);AN.R111=AN.R111.slice(0,-1);AN.R38=AN.R38.slice(0,3);AN.R140=[...AN.R140.slice(0,6),AN.R140.at(-1)];AN.R6=null;delete AN.R6;delete AN.R33e;delete AN.R28;delete AN.R4;
for(const k of Object.keys(W))if(!["R36","R135"].includes(k))delete W[k];
