// ---- Partie I ----
const D1=(x0,x1,y0,y1,k,f)=>{const X=x=>(x-x0)*k,Y=y=>(y1-y)*k,q=A=>X(A[0])+','+Y(A[1]);
const l=(A,B,c='var(--ink)',d,w=1.6)=>`<path d="M${q(A)}L${q(B)}" fill="none" stroke="${c}" stroke-width="${w}"${d?' stroke-dasharray="5 4"':''}/>`;
const o={l,
p:(P,c='var(--ink)',op=.1,d)=>`<polygon points="${P.map(q).join(' ')}" fill="${c}" fill-opacity="${op}" stroke="${c}" stroke-width="1"${d?' stroke-dasharray="5 4"':''}/>`,
a:(A,B,c='var(--ink)')=>{const x=X(B[0]),y=Y(B[1]),t=Math.atan2(y-Y(A[1]),x-X(A[0])),h=s=>(x-10*Math.cos(t+s))+','+(y-10*Math.sin(t+s));return l(A,B,c,0,2)+`<path d="M${x},${y}L${h(.4)}L${h(-.4)}Z" fill="${c}"/>`},
t:(A,s,c='var(--ink)')=>`<text x="${X(A[0])}" y="${Y(A[1])}" fill="${c}" font-size="15" text-anchor="middle" dominant-baseline="middle">${s}</text>`};
return `<svg viewBox="0 0 ${(x1-x0)*k} ${(y1-y0)*k}" style="width:100%;max-width:${(x1-x0)*k}px">${f(o).join('')}</svg>`};
// parallélogramme engendré par u et v
const D1P=(u,v,nu,nv,c='var(--red)')=>{const xs=[0,u[0],v[0],u[0]+v[0]],ys=[0,u[1],v[1],u[1]+v[1]];
return D1(Math.min(...xs)-.7,Math.max(...xs)+.7,Math.min(...ys)-.6,Math.max(...ys)+.6,60,o=>[
o.p([[0,0],u,[u[0]+v[0],u[1]+v[1]],v],c,.14,1),o.l([Math.min(...xs)-.5,0],[Math.max(...xs)+.5,0],'var(--mut)',0,1),o.l([0,Math.min(...ys)-.4],[0,Math.max(...ys)+.4],'var(--mut)',0,1),
o.a([0,0],u,c),o.a([0,0],v,c),o.t([u[0]*1.12+.15,u[1]*1.12-.2],nu,c),o.t([v[0]*1.12-.25,v[1]*1.12+.15],nv,c)])};
// Sarrus
const D1S=(M,sens)=>{const C=[0,1,2,3,4],X=j=>30+j*55,Y=i=>30+i*48;let s='';
const band=(j,d,c,op)=>`<path d="M${X(j)},${Y(0)}L${X(j+2*d)},${Y(2)}" stroke="${c}" stroke-opacity="${op}" stroke-width="28" stroke-linecap="round" fill="none"/>`;
if(!sens||sens==='d')[0,1,2].forEach(j=>s+=band(j,1,'var(--red)',.34-j*.08));
if(!sens||sens==='m')[2,3,4].forEach(j=>s+=band(j,-1,'var(--mut)',.5-(j-2)*.12));
M.forEach((r,i)=>C.forEach(j=>s+=`<text x="${X(j)}" y="${Y(i)}" fill="${j<3?'var(--ink)':'var(--mut)'}" font-size="16" text-anchor="middle" dominant-baseline="middle">${r[j%3]}</text>`));
return `<svg viewBox="0 0 280 156" style="width:100%;max-width:340px">${s}</svg>`};
const D1G=[['a₁₁','a₁₂','a₁₃'],['a₂₁','a₂₂','a₂₃'],['a₃₁','a₃₂','a₃₃']];

FG["determinants-5-p2-1"]=()=>D1S(D1G,'d');
FG["determinants-5-p2-2"]=()=>D1S(D1G,'m');
FG["determinants-5-p2-3"]=()=>D1S([[2,1,0],[1,'−1',3],[3,2,1]]);
FG["determinants-10-p15-5"]=()=>{const R=[0,1,2,0,1],X=j=>35+j*70,Y=i=>25+i*40;let s=`<rect x="8" y="6" width="194" height="118" fill="none" stroke="var(--mut)" stroke-dasharray="2 4"/>`;
[0,1,2].forEach(k=>{s+=`<path d="M${X(0)-20},${Y(k)-11}L${X(2)+25},${Y(k+2)+14}" stroke="var(--red)" fill="none"/><path d="M${X(0)-20},${Y(k+2)+11}L${X(2)+25},${Y(k)-14}" stroke="var(--mut)" stroke-dasharray="6 4" fill="none"/>`;
s+=`<text x="225" y="${Y(k+2)+18}" fill="var(--red)" font-size="18">+</text><text x="225" y="${Y(k)-8}" fill="var(--mut)" font-size="18">−</text>`});
R.forEach((r,i)=>[0,1,2].forEach(j=>s+=`<text x="${X(j)}" y="${Y(i)}" fill="${i<3?'var(--ink)':'var(--mut)'}" font-size="15" text-anchor="middle" dominant-baseline="middle">${D1G[r][j]}</text>`));
return `<svg viewBox="0 -12 245 250" style="width:100%;max-width:300px">${s}</svg>`};
const D1R=(f)=>D1(-.8,6.6,-.8,4.6,50,o=>[o.l([-.6,0],[6.4,0],'var(--mut)',0,1),o.l([0,-.6],[0,4.4],'var(--mut)',0,1),...f(o),o.a([0,0],[1,0]),o.a([0,0],[0,1]),o.t([1,-.35],'i'),o.t([-.3,1],'j'),o.t([-.35,-.35],'O')]);
FG["determinants-5-p3-2"]=()=>D1R(o=>[o.p([[0,0],[4.6,0],[4.6,2.5],[0,2.5]],'var(--red)',.14),o.a([0,0],[4.6,0],'var(--red)'),o.a([0,0],[0,2.5],'var(--red)'),o.t([4.6,-.35],'a'),o.t([-.3,2.5],'d'),o.t([5,.3],'v₁'),o.t([.35,2.9],'v₂')]);
FG["determinants-5-p3-3"]=()=>D1R(o=>[o.p([[0,0],[4.6,.62],[4.6,3.02],[0,2.4]],'var(--ink)',.06),o.p([[0,0],[0,2.4],[.82,2.51]],'var(--mut)',.5),o.p([[4.6,.62],[4.6,3.02],[5.42,3.13]],'var(--red)',.35,1),o.l([.82,2.51],[5.42,3.13]),o.l([4.6,.62],[5.42,3.13]),o.a([0,0],[4.6,.62],'var(--red)'),o.a([0,0],[.82,2.51],'var(--red)'),o.a([0,0],[0,2.4],'var(--red)'),o.t([5,.65],'v₁'),o.t([.95,2.9],'v₂'),o.t([-.4,2.4],'v′₂')]);
FG["determinants-5-p4-1"]=()=>D1R(o=>[o.p([[0,0],[4.6,.62],[4.6,3.02],[0,2.4]],'var(--mut)',.3),o.p([[0,0],[4.6,0],[4.6,2.4],[0,2.4]],'var(--red)',.18),o.a([0,0],[4.6,.62],'var(--mut)'),o.a([0,0],[4.6,0],'var(--red)'),o.a([0,0],[0,2.4],'var(--red)'),o.t([5,.65],'v₁'),o.t([4.6,-.4],'v′₁'),o.t([-.4,2.4],'v′₂')]);
FG["determinants-10-p13-1"]=()=>D1(-.6,8.4,-.7,7,52,o=>{const A=[1.3,.8],B=[5.6,3.3],D=[2.3,5.4],C=[6.6,7-.4],t=((D[0]-A[0])*4.3+(D[1]-A[1])*2.5)/(4.3*4.3+2.5*2.5),H=[A[0]+4.3*t,A[1]+2.5*t];C[0]=B[0]+D[0]-A[0];C[1]=B[1]+D[1]-A[1];
return [o.l([-.4,0],[8,0],'var(--mut)',0,1),o.l([0,-.4],[0,6.6],'var(--mut)',0,1),o.p([A,B,C,D],'var(--red)',.1),o.a([0,0],[1,0]),o.a([0,0],[0,1]),o.t([1,-.35],'e₁'),o.t([-.35,1],'e₂'),
o.a(A,B,'var(--red)'),o.a(A,D,'var(--red)'),o.l(D,H,'var(--ink)',1),o.l(A,[4.6,.8],'var(--mut)',0,1),o.t([1.1,.45],'A'),o.t([6,3.2],'B'),o.t([C[0]+.3,C[1]],'C'),o.t([2,5.7],'D'),
o.t([2.9,1.15],'θ'),o.t([2.05,2.15],'θ′'),o.t([4,2],'r'),o.t([1.45,3.3],'r′'),o.t([5,4.3],'r′ |sin(θ′−θ)|')]});
FG["determinants-6-p6-1"]=()=>D1P([0,1.5],[2,0],'u','v');
FG["determinants-6-p6-2"]=()=>D1P([2,.5],[0,1],'u','v');
FG["determinants-6-p6-3"]=()=>D1P([1.6,1.2],[-1.2,1.6],'u (angle θ)','v');
FG["determinants-6-p6-4"]=()=>D1P([2,.5],[.5,2],'u','v');
FG["determinants-6-p1-3"]=()=>D1P([1.5,0],[1,2],'3e₁/2','2e₂');
FG["determinants-6-p1-4"]=()=>D1(-1,9,-1,4.4,45,o=>{const b=(x,k,n)=>{const u=[1.5*k,0],v=[.4*k,1.5*k],w=[-.4*k,-.4*k],P=(a,b,c)=>[x+a*u[0]+b*v[0]+c*w[0],a*u[1]+b*v[1]+c*w[1]],c='var(--red)';
return o.p([P(0,0,0),P(1,0,0),P(1,1,0),P(0,1,0)],c,.08,1)+o.p([P(0,0,0),P(1,0,0),P(1,0,1),P(0,0,1)],c,.3,1)+o.p([P(0,0,0),P(0,1,0),P(0,1,1),P(0,0,1)],c,.18,1)+o.a(P(0,0,0),P(1,0,0),c)+o.a(P(0,0,0),P(0,1,0),c)+o.a(P(0,0,0),P(0,0,1),c)+o.t([P(1,0,0)[0]+.4,0],n+'u')+o.t([P(0,1,0)[0]-.2,P(0,1,0)[1]+.3],n+'v')+o.t([P(0,0,1)[0]-.35,P(0,0,1)[1]-.1],n+'w')};
return [b(.4,1,''),b(4.6,2,'2')]});
FG["determinants-6-p1-5"]=()=>D1(-1.2,5,-.6,2.6,70,o=>[o.p([[0,0],[2,0],[1.4,1.8],[-.6,1.8]],'var(--red)',.16,1),o.p([[2,0],[3,0],[2.4,1.8],[1.4,1.8]],'var(--mut)',.2,1),o.a([0,0],[2,0],'var(--red)'),o.a([0,0],[-.6,1.8],'var(--red)'),o.a([2,0],[3,0]),o.a([2,0],[1.4,1.8]),o.t([1,-.3],'u','var(--red)'),o.t([2.6,-.3],'u′'),o.t([-.75,2.1],'v','var(--red)'),o.t([1.35,2.1],'v')]);

COURS({
R1e:{t:R`Le déterminant est **un seul nombre** calculé à partir de $n$ vecteurs (ou d'une matrice carrée de taille $n$).<p>En taille $2$ c'est une aire avec un signe, en taille $3$ un volume avec un signe. S'il est nul, la figure est aplatie : la matrice n'est pas inversible.`},
R2e:{t:R`Les déterminants viennent des **systèmes linéaires** : on cherchait une formule qui donne les solutions d'un coup.<p>Maclaurin puis Cramer trouvent ces formules, Vandermonde et Laplace inventent le développement selon une ligne ou une colonne, et Cauchy démontre la théorie générale.`},
R3:{h:R`Découpe la matrice verticalement.`,t:R`On regarde une matrice comme une suite de colonnes posées côte à côte.`,
 v:[[R`A=\begin{pmatrix}1&2\\3&4\end{pmatrix}`,R`Une matrice $2\times2$, donnée par ses coefficients.`],
  [[R`C_1=\binom{1}{3}`,R`C_2=\binom{2}{4}`],R`On découpe verticalement : chaque colonne est un vecteur de $\K^2$.`],
  [R`A=(C_1\mid C_2)`,R`On écrit la matrice avec ses colonnes, séparées par des barres.`],
  [R`A=(C_1\mid\cdots\mid C_n)`,R`En taille $n$ : $n$ colonnes, chacune avec $n$ coefficients. L'ordre compte.`]]},
R4:{h:R`Combien de colonnes bougent à la fois ?`,t:R`$f$ est linéaire par rapport à chaque colonne quand, en ne faisant varier **qu'une seule** colonne (les autres bloquées), on obtient une application linéaire.`,
 v:[[R`f(C_1\mid C_2)`,R`$f$ reçoit une matrice, vue comme ses colonnes, et rend un nombre.`],
  [R`C\longmapsto f(C\mid C_2)`,R`On bloque $C_2$ : seule la première colonne bouge. Cette application doit être linéaire.`],
  [R`C\longmapsto f(C_1\mid C)`,R`Puis on bloque $C_1$ et on fait bouger la deuxième : linéaire aussi.`],
  [R`f(2C_1\mid 2C_2)=4\,f(C_1\mid C_2)`,R`Le piège : $f$ n'est pas linéaire « en la matrice ». Chaque colonne sort son propre facteur $2$.`]]},
R7:{h:R`Que se passe-t-il quand on échange deux colonnes ?`,t:R`Antisymétrique : échanger deux colonnes change le signe du résultat.`,
 v:[[R`f(C_1\mid C_2\mid C_3)=5`,R`Un cas : $f$ vaut $5$ sur cette matrice.`],
  [R`f(C_2\mid C_1\mid C_3)=-5`,R`On échange les colonnes $1$ et $2$ : le signe change.`],
  [R`f(C_2\mid C_3\mid C_1)=+5`,R`Un deuxième échange rechange le signe.`],
  [R`f(B)=(-1)^k f(A)`,R`Après $k$ échanges de colonnes, on a changé $k$ fois de signe.`]]},
R8:{h:R`Trois règles : retrouve-les.`,t:R`Il y a **une seule** façon d'associer un nombre à une matrice carrée en respectant trois règles : linéaire en chaque colonne, antisymétrique, et $1$ sur $I_n$. Ce nombre est $\det(A)$.`,
 v:[[R`\begin{vmatrix}0&3\\2&0\end{vmatrix}`,R`Un cas : les trois règles suffisent à le calculer.`],
  [R`=3\times2\times\begin{vmatrix}0&1\\1&0\end{vmatrix}`,R`Linéarité : chaque colonne sort son facteur ($2$ pour la première, $3$ pour la seconde).`],
  [R`=-6\times\begin{vmatrix}1&0\\0&1\end{vmatrix}`,R`Antisymétrie : on échange les colonnes, le signe change.`],
  [R`=-6`,R`Normalisation : $\det(I_2)=1$. Il n'y avait aucun choix possible.`],
  [R`A\longmapsto\det(A)\in\K`,R`Il faut les trois règles : sans $\det(I_n)=1$, $2\det$ ou l'application nulle marcheraient aussi.`]]},
R9:{h:R`Barres ou parenthèses ?`,t:R`Des **barres droites** désignent le déterminant (un nombre) ; des parenthèses désignent la matrice (un tableau).`,
 v:[[R`A=\begin{pmatrix}1&2\\3&4\end{pmatrix}`,R`Des parenthèses : c'est la matrice.`],
  [R`\det(A)=\begin{vmatrix}1&2\\3&4\end{vmatrix}=-2`,R`Des barres droites : c'est son déterminant, un nombre.`],
  [R`\det(A)=\det(C_1,\ldots,C_n)`,R`On peut aussi l'écrire comme fonction des $n$ colonnes.`],
  [R`\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}`,R`Le piège : une matrice non carrée n'a **pas** de déterminant.`]]},
R10:{h:R`Deux colonnes égales, et échange de colonnes.`,t:R`Pour une application linéaire en chaque colonne, « vaut $0$ dès que deux colonnes sont égales » et « change de signe quand on échange deux colonnes » veulent dire la même chose.`,
 v:[[R`\begin{vmatrix}1&1\\2&2\end{vmatrix}=0`,R`Première propriété : deux colonnes égales donnent $0$.`],
  [R`\begin{vmatrix}1&3\\2&4\end{vmatrix}=-\begin{vmatrix}3&1\\4&2\end{vmatrix}`,R`Deuxième propriété : échanger deux colonnes change le signe.`],
  [R`\text{colonnes égales}=0\iff\text{antisymétrie}`,R`Pour $f$ linéaire en chaque colonne, chacune entraîne l'autre.`],
  [R`f(C_1\mid C_1)=-f(C_1\mid C_1)`,R`Le lien se voit ici : échanger deux colonnes égales ne change rien, mais doit changer le signe.`]],
 g:[[R`B=(\cdots\mid \z{C_i+C_j}\mid\cdots\mid \z{C_i+C_j}\mid\cdots)`,R`Sens 1. On suppose $f$ nulle quand deux colonnes sont égales. On fabrique $B$ en mettant $C_i+C_j$ aux places $i$ et $j$.`],
  [R`f(B)=0`,R`$B$ a deux colonnes égales.`],
  [R`0=f(C_i,C_i)+f(C_i,C_j)+f(C_j,C_i)+f(C_j,C_j)`,R`On développe par linéarité, d'abord à la place $i$ puis à la place $j$. Les autres colonnes ne bougent pas, on ne les écrit pas.`],
  [R`0=\z{0}+f(C_i,C_j)+f(C_j,C_i)+\z{0}`,R`Les termes avec deux fois la même colonne sont nuls par hypothèse.`],
  [R`f(C_j,C_i)=-f(C_i,C_j)`,R`Donc échanger les colonnes $i$ et $j$ change le signe : $f$ est antisymétrique.`],
  [R`B=A\quad\text{si }C_i=C_j`,R`Sens 2. On suppose $f$ antisymétrique. Si on échange deux colonnes égales, on retrouve la même matrice.`],
  [R`f(A)=f(B)=-f(A)`,R`Même matrice, et l'antisymétrie impose le signe moins.`],
  [R`2f(A)=0\ \Longrightarrow\ f(A)=0`,R`On a le droit de diviser par $2$ dans $\K=\R$ ou $\C$.`]],
 p:R`Mets $C_i+C_j$ aux deux places $i$ et $j$, puis développe.`},
R11e:{t:R`Trois mots de vocabulaire. **Multilinéaire** : linéaire en chaque colonne. **Alternée** : nulle dès que deux colonnes sont égales. **Antisymétrique** : un échange de colonnes change le signe.<p>Le déterminant est la seule forme multilinéaire alternée qui vaut $1$ sur $I_n$ ; les autres sont ses multiples (voir~\ref{e:R245}).`},
R12:{h:R`Une seule colonne change, les autres sont recopiées.`,t:R`Le déterminant est linéaire en **une colonne à la fois** : on peut couper une somme et sortir un facteur, les autres colonnes restant identiques.`,
 v:[[R`\begin{vmatrix}1&\z{2+3}\\4&5+1\end{vmatrix}`,R`La deuxième colonne est la somme de $\binom{2}{5}$ et $\binom{3}{1}$.`],
  [R`\begin{vmatrix}1&2\\4&5\end{vmatrix}+\begin{vmatrix}1&3\\4&1\end{vmatrix}`,R`On coupe en deux déterminants. La première colonne est recopiée dans les deux.`],
  [R`\begin{vmatrix}1&10\\4&20\end{vmatrix}=10\begin{vmatrix}1&1\\4&2\end{vmatrix}`,R`Un facteur commun à **une** colonne sort devant.`],
  [R`\det(\ldots,\lambda C_j+\mu C_j',\ldots)=\lambda\det(\ldots,C_j,\ldots)+\mu\det(\ldots,C_j',\ldots)`,R`La règle générale, pour la colonne $j$.`],
  [R`\det(A+B)\neq\det(A)+\det(B)`,R`Le piège : on ne coupe jamais toutes les colonnes d'un coup.`]]},
R16:{h:R`Deux matrices très simples.`,t:R`La matrice nulle a pour déterminant $0$, l'identité a pour déterminant $1$.`,
 v:[[R`\begin{vmatrix}0&0\\0&0\end{vmatrix}=0`,R`La matrice nulle : la figure est réduite à un point.`],
  [R`\begin{vmatrix}1&0\\0&1\end{vmatrix}=1`,R`L'identité : le carré unité, d'aire $1$.`],
  [[R`\det(0_n)=0`,R`\det(I_n)=1`],R`Vrai pour toute taille $n$.`]],
 g:[[R`C_1=C_2=0\qquad(n\geqslant2)`,R`Dans la matrice nulle, les deux premières colonnes sont égales.`],
  [R`\det(0_n)=0`,R`Deux colonnes égales donnent $0$ (proposition~\ref{e:R10}).`],
  [R`\det(0\cdot 0)=0\cdot\det(0)=0\qquad(n=1)`,R`En taille $1$ il n'y a qu'une colonne : on utilise la linéarité.`],
  [R`\det(I_n)=1`,R`C'est la troisième règle qui définit le déterminant (théorème~\ref{e:R8}).`]],
 p:R`Pour la matrice nulle, regarde ses colonnes.`},
R17:{h:R`Regarde la diagonale.`,t:R`Le déterminant d'une matrice diagonale est le produit des termes de la diagonale.`,
 v:[[R`\begin{vmatrix}2&0\\0&3\end{vmatrix}`,R`Un rectangle de côtés $2$ et $3$.`],
  [R`=2\times3=6`,R`Son aire : le produit de la diagonale.`],
  [R`\det(\operatorname{diag}(\lambda_1,\ldots,\lambda_n))=\lambda_1\cdots\lambda_n`,R`La règle générale.`],
  [R`\det(\lambda I_n)=\z{\lambda^n}`,R`Le piège : ce n'est pas $\lambda$, car **chacune** des $n$ colonnes sort un $\lambda$.`]],
 g:[[R`\det(A)=\det(\lambda_1e_1,\lambda_2e_2,\ldots,\lambda_ne_n)`,R`La colonne $k$ d'une matrice diagonale vaut $\lambda_k e_k$.`],
  [R`=\z{\lambda_1}\det(e_1,\lambda_2e_2,\ldots,\lambda_ne_n)`,R`Linéarité par rapport à la première colonne.`],
  [R`=\lambda_1\z{\lambda_2}\det(e_1,e_2,\ldots,\lambda_ne_n)`,R`Linéarité par rapport à la deuxième.`],
  [R`=\lambda_1\lambda_2\cdots\lambda_n\det(I_n)`,R`On recommence pour chaque colonne ; il reste l'identité.`],
  [R`=\lambda_1\lambda_2\cdots\lambda_n`,R`$\det(I_n)=1$.`]],
 p:R`Sors le coefficient de chaque colonne, une colonne à la fois.`},
R19:{h:R`Barre une ligne et une colonne, avec un signe.`,t:R`On peut calculer un déterminant de taille $n$ avec des déterminants de taille $n-1$ : on parcourt une ligne, et pour chaque coefficient on barre sa ligne et sa colonne.`,
 v:[[[[["$1$","on"],["$2$","on"],["$0$","on"]],["$3$","$1$","$4$"],["$5$","$6$","$2$"]],R`On choisit une ligne, ici la première.`],
  [[[["$1$","on"],["$2$","no"],["$0$","no"]],[["$3$","no"],"$1$","$4$"],[["$5$","no"],"$6$","$2$"]],R`Pour le coefficient $1$ : on barre sa ligne et sa colonne. Il reste $\begin{vmatrix}1&4\\6&2\end{vmatrix}=-22$, avec le signe $+$.`],
  [[[["$1$","no"],["$2$","on"],["$0$","no"]],["$3$",["$1$","no"],"$4$"],["$5$",["$6$","no"],"$2$"]],R`Pour $2$ : il reste $\begin{vmatrix}3&4\\5&2\end{vmatrix}=-14$, avec le signe $-$.`],
  [R`1\times(-22)-2\times(-14)+0=6`,R`On additionne avec les signes. Le $0$ ne demande aucun calcul.`],
  [R`\det(A)=\sum_{j=1}^n(-1)^{i+j}a_{i,j}\det(A_{i,j})`,R`La formule : $(-1)^{i+j}$ donne le signe, $A_{i,j}$ est la matrice privée de la ligne $i$ et de la colonne $j$.`]],
 g:[[R`n=1:\ \det(a)=a`,R`Récurrence sur la taille. En taille $1$, les trois règles sont évidentes.`],
  [R`\det(A)=\sum_{j=1}^{n}(-1)^{i+j}a_{i,j}\det(A_{i,j})`,R`On suppose le déterminant construit en taille $n-1$, avec ses trois propriétés. On définit celui de taille $n$ par cette formule, ligne $i$ fixée.`],
  [R`C_k=\lambda C'_k+\mu C''_k`,R`Linéarité : on écrit la colonne $k$ comme une combinaison, les autres colonnes restent.`],
  [R`j\neq k:\ \det A_{i,j}=\z{\lambda\det A'_{i,j}+\mu\det A''_{i,j}}`,R`La colonne $k$ (privée de sa ligne $i$) est encore dans $A_{i,j}$ : on utilise la linéarité en taille $n-1$. $a_{i,j}$ ne change pas.`],
  [R`j=k:\ a_{i,k}=\z{\lambda a'_{i,k}+\mu a''_{i,k}}`,R`Ici c'est le coefficient qui est combiné ; $A_{i,k}$ ne change pas, puisque la colonne $k$ est supprimée.`],
  [R`\det A=\lambda\det A'+\mu\det A''`,R`On regroupe les termes en $\lambda$ et en $\mu$ : propriété de linéarité prouvée.`],
  [R`C_r=C_s,\ k\notin\{r,s\}:\ \det A_{i,k}=0`,R`Deux colonnes égales ($r<s$) : $A_{i,k}$ les garde toutes les deux, donc son déterminant est nul.`],
  [R`\det A_{i,s}=(-1)^{s-r-1}\det A_{i,r}`,R`$A_{i,r}$ et $A_{i,s}$ ont les mêmes colonnes dans un autre ordre : $s-r-1$ échanges voisins les remettent en place.`],
  [R`\det A=\big((-1)^{i+r}+(-1)^{i+s}(-1)^{s-r-1}\big)a_{i,r}\det A_{i,r}=0`,R`Il ne reste que les termes $r$ et $s$, avec $a_{i,r}=a_{i,s}$. Les deux signes sont opposés.`],
  [R`\det I_n=(-1)^{2i}\det I_{n-1}=1`,R`Pour l'identité, seul le terme $j=i$ n'est pas nul. Les trois règles sont vraies : la récurrence est finie.`]],
 p:R`Récurrence sur $n$ : vérifie les trois propriétés pour la formule.`},
R20e:{t:R`La formule oblige à choisir une ligne $i$. Le choix ne change rien : chaque ligne donne une application qui vérifie les trois règles, et il n'en existe qu'une.<p>En pratique, prends la ligne qui a le plus de zéros.`},
R21:{h:R`Un produit en croix.`,t:R`En taille $2$, les trois règles donnent une seule formule : $ad-bc$.`,
 v:[[R`\begin{vmatrix}a&b\\c&d\end{vmatrix}`,R`Quatre coefficients.`],
  [R`\z{ad}`,R`On multiplie la diagonale descendante.`],
  [R`ad-\z{bc}`,R`On retranche le produit de l'autre diagonale.`],
  [R`\begin{vmatrix}3&1\\2&4\end{vmatrix}=3\times4-1\times2=10`,R`Un cas.`],
  [R`bc-ad`,R`Le piège : l'ordre des deux produits donne le signe.`]]},
R22:{h:R`Les colonnes sont $\binom ab$ et $\binom cd$.`,t:R`Ici la matrice est notée colonne par colonne : $\binom ab$ puis $\binom cd$. Le résultat reste « diagonale descendante moins l'autre ».`,
 v:[[[R`C_1=\binom{a}{b}`,R`C_2=\binom{c}{d}`],R`Attention aux lettres : $b$ est en bas à gauche, $c$ en haut à droite.`],
  [R`\begin{vmatrix}a&\z{c}\\\z{b}&d\end{vmatrix}`,R`La matrice.`],
  [R`ad-bc`,R`$ad$ sur la diagonale descendante, moins $bc$ sur l'autre.`]],
 g:[[R`f(A)=ad-bc`,R`On pose cette formule et on vérifie les trois règles : par unicité, ce sera $\det$.`],
  [R`(\lambda a+\mu a')d-(\lambda b+\mu b')c`,R`On combine la première colonne avec $\binom{a'}{b'}$.`],
  [R`=\lambda(ad-bc)+\mu(a'd-b'c)`,R`On développe et on regroupe : linéaire en la première colonne. Même calcul pour la seconde.`],
  [R`cb-da=\z{-}(ad-bc)`,R`On échange les colonnes : le signe change, donc antisymétrie.`],
  [R`f(I_2)=1\times1-0\times0=1`,R`Normalisation.`],
  [R`f=\det`,R`Une seule application vérifie les trois règles (théorème~\ref{e:R8}).`]],
 p:R`Vérifie que $ad-bc$ respecte les trois règles.`},
R25:{h:R`Six produits, pris en diagonale.`,t:R`En taille $3$, les trois règles donnent aussi une seule formule : trois produits avec $+$, trois avec $-$ (règle de Sarrus).`,
 v:[[D1S([['a','b','c'],['d','e','f'],['g','h','i']],'x'),R`On recopie les deux premières colonnes à droite.`],
  [D1S([['a','b','c'],['d','e','f'],['g','h','i']],'d'),R`Les diagonales descendantes comptent $+$ : $aei+bfg+cdh$.`],
  [D1S([['a','b','c'],['d','e','f'],['g','h','i']],'m'),R`Les diagonales montantes comptent $-$ : $ceg+afh+bdi$.`],
  [R`aei+bfg+cdh-ceg-bdi-afh`,R`Le total : six produits, un coefficient par ligne et par colonne.`]]},
R26:{h:R`Trois produits avec $+$, trois avec $-$.`,t:R`La même formule, écrite avec les indices $a_{i,j}$.`,
 v:[[D1S(D1G,'d'),R`Trois diagonales descendantes : signe $+$.`],
  [D1S(D1G,'m'),R`Trois diagonales montantes : signe $-$.`],
  [R`a_{1,1}a_{2,2}a_{3,3}`,R`Dans chaque produit, les trois lignes et les trois colonnes apparaissent une fois chacune.`]],
 g:[[R`f(A)=\text{les six produits avec leurs signes}`,R`On pose la formule et on vérifie les trois règles.`],
  [R`(\lambda a_{i,1}+\mu a'_{i,1})`,R`Linéarité : chaque produit contient exactement un coefficient de la première colonne.`],
  [R`f(\lambda C_1+\mu C'_1,C_2,C_3)=\lambda f(A)+\mu f(A')`,R`On développe les six produits et on regroupe. Pareil pour les colonnes $2$ et $3$.`],
  [R`C_1\leftrightarrow C_2:\ f(A')=\z{-}f(A)`,R`On remplace : les produits $+$ deviennent les produits $-$ et inversement.`],
  [R`C_1\leftrightarrow C_3,\ C_2\leftrightarrow C_3:\ f(A')=-f(A)`,R`Même vérification pour les deux autres échanges : $f$ est antisymétrique.`],
  [R`f(I_3)=1`,R`Seul le produit de la diagonale n'est pas nul.`],
  [R`f=\det`,R`Par unicité (théorème~\ref{e:R8}).`]],
 p:R`Vérifie les trois règles sur la formule ; chaque produit a un seul terme par colonne.`},
R28e:{t:R`La règle de Sarrus ne marche **que** pour les matrices $3\times3$. En taille $4$, des diagonales donneraient un résultat faux.<p>Les autres méthodes (opérations, développement) marchent en toute taille.`},
R31:{h:R`Longueurs et angle.`,t:R`Le déterminant de deux vecteurs du plan, c'est longueur $\times$ longueur $\times$ sinus de l'angle de $\vec u$ vers $\vec v$.`,
 v:[[D1P([2,0],[0,1.5],'u','v'),R`Angle droit, de $u$ vers $v$ dans le sens direct : le sinus vaut $1$, $\det=2\times1{,}5=3$.`],
  [D1P([2,0],[1,1.5],'u','v'),R`En penchant $v$ sans changer sa hauteur, on garde la même valeur : $3$.`],
  [D1P([2,0],[1.6,.3],'u','v'),R`Plus $v$ se rapproche de $u$, plus le sinus et le déterminant sont petits.`],
  [R`\det(\vec u,\vec v)=\lVert\vec u\rVert\,\lVert\vec v\rVert\sin(\vec u,\vec v)`,R`La définition. Si un vecteur est nul, l'angle n'existe pas : on pose $0$.`]]},
R32:{h:R`Les règles de calcul, puis le lien avec les bases.`,t:R`Ce déterminant est linéaire en chaque vecteur et antisymétrique ; il est non nul exactement quand les deux vecteurs forment une base.`,
 v:[[D1P([2,0],[.6,1.5],'u','v'),R`Parallélogramme non aplati : $\det\neq0$, les vecteurs forment une base.`],
  [R`\det(\vec v,\vec u)=-\det(\vec u,\vec v)`,R`Échanger les vecteurs inverse l'angle, donc le signe du sinus.`],
  [R`\det(\lambda\vec u+\vec v,\vec w)=\lambda\det(\vec u,\vec w)+\det(\vec v,\vec w)`,R`Linéarité à gauche ; elle vaut aussi à droite.`],
  [R`\det(\vec u,2\vec u)=0`,R`Vecteurs colinéaires : parallélogramme aplati, pas de base.`]]},
R33:{h:R`Un produit en croix sur les coordonnées.`,t:R`Dans une base orthonormée directe, ce déterminant se calcule avec les coordonnées : $xy'-yx'$.`,
 v:[[[R`\vec u\,(3,1)`,R`\vec v\,(1,2)`],R`On connaît les coordonnées.`],
  [R`\begin{vmatrix}3&1\\1&2\end{vmatrix}`,R`On les range **en colonnes** : $\vec u$ puis $\vec v$.`],
  [R`3\times2-1\times1=5`,R`Produit en croix.`],
  [R`\det(\vec u,\vec v)=xy'-yx'`,R`La règle. Elle demande une base orthonormée directe.`]],
 g:[[R`\det(\vec u,\vec v)=\det(x\vec\imath+y\vec\jmath,\;x'\vec\imath+y'\vec\jmath)`,R`On écrit les deux vecteurs dans la base.`],
  [R`=x\det(\vec\imath,\vec v)+y\det(\vec\jmath,\vec v)`,R`Linéarité à gauche (théorème~\ref{e:R32}).`],
  [R`=xx'\det(\vec\imath,\vec\imath)+xy'\det(\vec\imath,\vec\jmath)+yx'\det(\vec\jmath,\vec\imath)+yy'\det(\vec\jmath,\vec\jmath)`,R`Linéarité à droite.`],
  [R`\det(\vec\imath,\vec\imath)=\det(\vec\jmath,\vec\jmath)=0`,R`Un vecteur est colinéaire à lui-même.`],
  [R`=(xy'-yx')\det(\vec\imath,\vec\jmath)`,R`Antisymétrie : $\det(\vec\jmath,\vec\imath)=-\det(\vec\imath,\vec\jmath)$.`],
  [R`=xy'-yx'`,R`La base est orthonormée directe : $\det(\vec\imath,\vec\jmath)=1$.`]],
 p:R`Décompose $\vec u$ et $\vec v$ dans la base, puis développe.`},
R34:{h:R`Une aire, avec un signe.`,t:R`Le déterminant est l'aire du parallélogramme, avec un signe qui dit dans quel sens on tourne de $\vec u$ vers $\vec v$.`,
 v:[[D1P([2,.5],[.5,1.8],'u','v'),R`De $u$ vers $v$ on tourne dans le sens direct : $\det=+\mathcal A$.`],
  [D1P([.5,1.8],[2,.5],'u','v'),R`Les deux vecteurs échangés : même aire, $\det=-\mathcal A$.`],
  [D1P([2,.5],[1.2,.3],'u','v'),R`Vecteurs colinéaires : aire nulle, $\det=0$, pas de base.`],
  [R`\lvert\det(A)\rvert=\mathcal A`,R`L'aire géométrique est la valeur absolue, $A$ ayant $\vec u,\vec v$ pour colonnes.`]]},
R35:{h:R`Pense à la valeur absolue.`,t:R`L'aire d'un parallélogramme est la valeur absolue du déterminant de ses deux vecteurs.`,
 v:[[D1P([2,0],[0,1.5],'u','v'),R`Rectangle : aire $3$.`],
  [D1P([2,0],[1,1.5],'u','v'),R`On penche un côté : même base, même hauteur, aire $3$.`],
  [R`\left\lvert\det\begin{pmatrix}2&1\\0&1{,}5\end{pmatrix}\right\rvert=3`,R`Le déterminant donne bien $3$.`],
  [R`\mathcal A=\lvert ad-bc\rvert`,R`La règle. N'oublie pas la valeur absolue : une aire n'est jamais négative.`]],
 g:[[R`v_1=\binom a0,\ v_2=\binom0d:\ \mathcal A=\lvert ad\rvert=\lvert\det\rvert`,R`Cas d'un rectangle : c'est immédiat. On va s'y ramener.`],
  [R`v_1,v_2\text{ colinéaires}:\ \mathcal A=0=\det`,R`Parallélogramme aplati. On suppose maintenant qu'ils ne le sont pas.`],
  [R`v'_2=v_2-\tfrac ba v_1=\binom{0}{d-\frac ba c}`,R`Si $a\neq0$, avec $v_1=\binom ac$ et $v_2=\binom bd$ : on rend le second vecteur vertical.`],
  [R`\mathcal A(v_1,v'_2)=\mathcal A(v_1,v_2)`,R`Géométriquement, on coupe un triangle d'un côté et on le recolle de l'autre.`],
  [R`\det(v_1,v'_2)=ad-bc=\det(v_1,v_2)`,R`Le déterminant ne change pas non plus.`],
  [R`v'_1=\binom a0`,R`On rend de même $v_1$ horizontal : aire et déterminant sont conservés.`],
  [R`\mathcal A=\lvert\det(v'_1,v'_2)\rvert=\lvert ad-bc\rvert`,R`On a un rectangle : le premier cas s'applique.`],
  [R`a=0:\ v'_2=v_2-\tfrac dc v_1=\binom b0,\ \mathcal A=\lvert bc\rvert`,R`Ici $c\neq0$. Le rectangle a pour côtés $\lvert c\rvert$ et $\lvert b\rvert$, et $\det=-bc$.`]],
 p:R`Transforme le parallélogramme en rectangle sans changer ni l'aire ni le déterminant.`},
R38:{h:R`Produit vectoriel puis produit scalaire.`,t:R`Le déterminant de trois vecteurs de l'espace, ou produit mixte : on fait le produit vectoriel des deux premiers, puis le produit scalaire avec le troisième.`,
 v:[[[R`\vec u=(1,0,0)`,R`\vec v=(0,2,0)`,R`\vec w=(1,1,3)`],R`Trois vecteurs.`],
  [R`\vec u\wedge\vec v=(0,0,2)`,R`Un vecteur perpendiculaire à la base, de longueur l'aire de la base : $2$.`],
  [R`(\vec u\wedge\vec v)\cdot\vec w=2\times3=6`,R`Le produit scalaire ne garde que la hauteur de $\vec w$ : on obtient base $\times$ hauteur.`],
  [R`\det(\vec u,\vec v,\vec w)=(\vec u\wedge\vec v)\cdot\vec w`,R`La définition. Le résultat est un nombre.`]]},
R39:{h:R`Les mêmes règles que dans le plan.`,t:R`Le produit mixte est linéaire en chaque vecteur, antisymétrique, et non nul exactement pour les bases.`,
 v:[[R`\det(\vec\imath,\vec\jmath,\vec k)=1`,R`La base de départ : le cube unité.`],
  [R`\det(\vec\jmath,\vec\imath,\vec k)=-1`,R`Un échange change le signe.`],
  [R`\det(2\vec\imath,\vec\jmath,\vec k)=2`,R`Un facteur sur un seul vecteur sort devant.`],
  [R`\det(\vec\imath,\vec\jmath,\vec\imath+\vec\jmath)=0`,R`Trois vecteurs dans un même plan : ce n'est pas une base.`]]},
R40:{h:R`Range les coordonnées en colonnes.`,t:R`Dans une base orthonormée directe, on range les coordonnées en colonnes et on applique Sarrus.`,
 v:[[R`\begin{vmatrix}1&0&1\\0&2&1\\0&0&3\end{vmatrix}`,R`Les coordonnées de $\vec u,\vec v,\vec w$ en colonnes.`],
  [R`1\times2\times3=6`,R`Sarrus : ici un seul des six produits n'est pas nul.`],
  [R`xy'z''+x'y''z+x''yz'-x''y'z-y''z'x-z''x'y`,R`La formule générale : c'est Sarrus.`]],
 g:[[R`\vec u\wedge\vec v=(yz'-zy',\;zx'-xz',\;xy'-yx')`,R`Coordonnées du produit vectoriel, en base orthonormée directe.`],
  [R`\det(\vec u,\vec v,\vec w)=(\vec u\wedge\vec v)\cdot\vec w`,R`Définition~\ref{e:R38}.`],
  [R`=x''(yz'-zy')+y''(zx'-xz')+z''(xy'-yx')`,R`Produit scalaire : on multiplie coordonnée par coordonnée.`],
  [R`=xy'z''+x'y''z+x''yz'-x''y'z-y''z'x-z''x'y`,R`On développe et on range les $+$ puis les $-$.`]],
 p:R`Écris les coordonnées de $\vec u\wedge\vec v$.`},
R41:{h:R`Un volume, avec un signe.`,t:R`La valeur absolue du produit mixte est le volume du parallélépipède ; son signe dit si les trois vecteurs sont dans le sens direct.`,
 v:[[R`\det(\vec\imath,\vec\jmath,\vec k)=1`,R`Le cube unité : volume $1$, sens direct.`],
  [R`\det(2\vec\imath,3\vec\jmath,4\vec k)=24`,R`Un pavé $2\times3\times4$.`],
  [R`\det(3\vec\jmath,2\vec\imath,4\vec k)=-24`,R`Même pavé, ordre indirect : signe moins.`],
  [R`\mathcal V=\lvert\det(\vec u,\vec v,\vec w)\rvert`,R`La règle. Volume nul exactement quand les vecteurs sont coplanaires.`]],
 g:[[R`\vec u,\vec v,\vec w\text{ coplanaires}:\ \mathcal V=0=\det`,R`Parallélépipède aplati (théorème~\ref{e:R39}). On suppose maintenant qu'ils ne le sont pas.`],
  [R`v_j\leftarrow v_j+\lambda v_k\quad(k\neq j)`,R`Cette opération ne change ni le volume (découpage comme dans le plan) ni le déterminant (propriété~\ref{e:R47}).`],
  [R`M=\begin{pmatrix}\z{\alpha}&0&0\\ *&*&*\\ *&*&*\end{pmatrix}`,R`La première ligne n'est pas nulle : on met un coefficient non nul dans $v_1$, puis on annule la première coordonnée de $v_2$ et $v_3$.`],
  [R`M=\begin{pmatrix}\alpha&0&0\\ *&\z{\beta}&0\\ *&*&\gamma\end{pmatrix}`,R`De même on obtient $\beta\neq0$ en $v_2$, puis on annule la deuxième coordonnée de $v_3$. La famille reste libre, donc $\gamma\neq0$.`],
  [R`M=\operatorname{diag}(\alpha,\beta,\gamma)`,R`On retranche des multiples de $v_3$, puis de $v_2$, pour annuler le reste.`],
  [R`\mathcal V=\lvert\alpha\beta\gamma\rvert=\lvert\det\rvert`,R`C'est un pavé, et le déterminant vaut $\alpha\beta\gamma$ (propriété~\ref{e:R17}).`]],
 p:R`Transforme le parallélépipède en pavé par des opérations $v_j\leftarrow v_j+\lambda v_k$.`},
R42e:{t:R`Calculer le produit mixte revient à développer le déterminant selon la première colonne : chaque coordonnée de $\vec u$ multiplie un petit déterminant $2\times2$, avec les signes $+$, $-$, $+$.`},
R44:{h:R`Quelle figure vaut $1$ ?`,t:R`Pour mesurer une aire ou un volume avec un signe, on choisit une base directe comme unité : elle mesure $1$.`,
 v:[[D1P([1,0],[0,1],'e₁','e₂'),R`L'unité : le parallélogramme de la base $\mathcal B$, d'aire orientée $1$.`],
  [D1P([3,0],[0,2],'3e₁','2e₂'),R`Celui-ci contient $6$ fois l'unité : $\det_{\mathcal B}=6$.`],
  [D1P([0,1],[1,0],'e₂','e₁'),R`Dans l'autre ordre, base indirecte : $\det_{\mathcal B}(e_2,e_1)=-1$.`],
  [R`\det_{\mathcal B}(\mathcal B)=1`,R`Dans l'espace, pareil avec trois vecteurs et un volume.`]]},
R46:{h:R`Quand la figure est-elle aplatie ?`,t:R`Des vecteurs forment une base exactement quand la figure qu'ils engendrent n'est pas aplatie, c'est-à-dire quand le déterminant n'est pas nul.`,
 v:[[D1P([2,.5],[.5,1.5],'u','v'),R`Parallélogramme non aplati : $\det\neq0$, base.`],
  [D1P([2,.5],[1.2,.3],'u','v'),R`Aplati : $\det=0$, pas de base.`],
  [R`\text{base}\iff\det_{\mathcal B}\neq0`,R`Vrai dans le plan (deux vecteurs) et dans l'espace (trois vecteurs).`]]},
R47:{h:R`Vecteurs égaux, échange, somme.`,t:R`Le déterminant géométrique suit les mêmes règles de calcul : alterné, antisymétrique, linéaire en chaque vecteur.`,
 v:[[R`\det_{\mathcal B}(\vec u,\vec u)=0`,R`Deux vecteurs égaux : figure aplatie.`],
  [R`\det_{\mathcal B}(\vec v,\vec u)=-\det_{\mathcal B}(\vec u,\vec v)`,R`Un échange change le signe.`],
  [D1P([2,0],[.6,1.5],'2u','v'),R`Doubler un vecteur double l'aire.`],
  [R`\det_{\mathcal B}(\vec u+\vec u',\vec v)=\det_{\mathcal B}(\vec u,\vec v)+\det_{\mathcal B}(\vec u',\vec v)`,R`Une somme dans une case se coupe en deux.`]]},
R48:{h:R`Regarde le signe.`,t:R`Le signe du déterminant donne l'orientation : positif pour une base directe.`,
 v:[[D1P([2,.3],[.5,1.6],'u','v'),R`De $u$ vers $v$ dans le sens inverse des aiguilles d'une montre : $\det>0$, base directe.`],
  [D1P([.5,1.6],[2,.3],'u','v'),R`Sens des aiguilles : $\det<0$, base indirecte.`],
  [R`\text{base directe}\iff\det_{\mathcal B}>0`,R`Vrai aussi dans l'espace. Le mot « directe » se mesure par rapport à $\mathcal B$.`]]}
});

EXEMPLES({
R5:{q:R`$f$ est linéaire par rapport aux colonnes. $A=\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}$, $B=\begin{pmatrix}1&4&3\\4&10&6\\7&16&9\end{pmatrix}$. Que vaut $f(B)$ en fonction de $f(A)$ ?`,h:R`Compare les colonnes une à une.`,
 g:[[R`C_1(B)=C_1(A),\quad C_3(B)=C_3(A)`,R`Seule la deuxième colonne change.`],[R`\begin{pmatrix}4\\10\\16\end{pmatrix}=\z{2}\begin{pmatrix}2\\5\\8\end{pmatrix}`,R`La deuxième colonne est doublée.`],[R`f(B)=2f(A)`,R`Linéarité par rapport à la deuxième colonne.`]]},
R6:{q:R`$A=\begin{pmatrix}1&2&8\\2&3&8\\3&4&8\end{pmatrix}$, $B=\begin{pmatrix}1&2&3\\2&3&4\\3&4&5\end{pmatrix}$, $C=\begin{pmatrix}1&2&5\\2&3&4\\3&4&3\end{pmatrix}$ et $f$ linéaire par rapport aux colonnes. Quel lien entre $f(A)$, $f(B)$, $f(C)$ ?`,h:R`Additionne les troisièmes colonnes de $B$ et $C$.`,
 g:[[R`C_1,\ C_2\ \text{identiques dans }A,B,C`,R`Une seule colonne diffère.`],[R`\begin{pmatrix}3\\4\\5\end{pmatrix}+\begin{pmatrix}5\\4\\3\end{pmatrix}=\begin{pmatrix}8\\8\\8\end{pmatrix}`,R`La troisième colonne de $A$ est la somme.`],[R`f(A)=f(B)+f(C)`,R`Linéarité par rapport à la troisième colonne.`]]},
R13:{q:R`Coupe $\begin{vmatrix}1&2+3&-1\\2&3+2&5\\0&-1+4&2\end{vmatrix}$ en deux, et sors un facteur $2$ de $\begin{vmatrix}1&3&6\\2&-1&-2\\0&4&12\end{vmatrix}$.`,h:R`Travaille sur une seule colonne.`,
 g:[[R`\begin{vmatrix}1&\z2&-1\\2&\z3&5\\0&\z{-1}&2\end{vmatrix}+\begin{vmatrix}1&\z3&-1\\2&\z2&5\\0&\z4&2\end{vmatrix}`,R`La colonne $2$ est une somme ; les colonnes $1$ et $3$ sont recopiées.`],[R`\z2\begin{vmatrix}1&3&3\\2&-1&-1\\0&4&6\end{vmatrix}`,R`Dans le second, la colonne $3$ vaut $2$ fois $(3,-1,6)$.`]]},
R14:{q:R`Sors le facteur $5$ de $\begin{vmatrix}6&5&4\\7&-10&-3\\12&25&-1\end{vmatrix}$, et coupe $\begin{vmatrix}3&2&4-3\\7&-5&3-2\\9&2&10-4\end{vmatrix}$.`,h:R`Regarde la colonne 2 du premier, la colonne 3 du second.`,
 g:[[R`\z5\times\begin{vmatrix}6&1&4\\7&-2&-3\\12&5&-1\end{vmatrix}`,R`La colonne $2$ est un multiple de $5$.`],[R`\begin{vmatrix}3&2&4\\7&-5&3\\9&2&10\end{vmatrix}\z-\begin{vmatrix}3&2&3\\7&-5&2\\9&2&4\end{vmatrix}`,R`La colonne $3$ est une différence : linéarité avec $\lambda=1$, $\mu=-1$.`]]},
R15:{q:R`Que vaut le déterminant d'une matrice $(\lambda)$ de taille $1$ ?`,h:R`Utilise la linéarité et $\det(I_1)=1$.`,
 t:R`$\det(\lambda)=\lambda$ : le nombre lui-même. Ce n'est pas une valeur absolue : $\det(-3)=-3$.`},
R18:{q:R`Calcule les déterminants des matrices qui n'ont que des $1$ sur l'autre diagonale, en tailles $2$, $3$, $4$, puis $n$.`,h:R`Échange les colonnes deux à deux pour retrouver $I_n$.`,
 g:[[R`d_1=-\det(I_2)=-1`,R`Un échange $C_1\leftrightarrow C_2$.`],[R`d_2=-\det(I_3)=-1`,R`Un seul échange $C_1\leftrightarrow C_3$ ; la colonne du milieu est déjà à sa place.`],[R`d_4=(-1)^2=1`,R`Deux échanges : $C_1\leftrightarrow C_4$ et $C_2\leftrightarrow C_3$.`],[R`n=2k\ \text{ou}\ 2k+1:\ \det C_n=(-1)^{k}`,R`Il faut $k$ échanges, un par paire de colonnes ; en taille impaire, celle du milieu ne bouge pas.`],[R`\det C_n=(-1)^{n(n-1)/2}`,R`La même chose en une seule formule.`]]},
R23:{q:R`Calcule le déterminant de $\begin{pmatrix}1&2\\3&4\end{pmatrix}$.`,h:R`Produit en croix.`,g:[[R`1\times4-2\times3`,R`Diagonale descendante moins l'autre.`],[R`=-2`,R`Un déterminant peut être négatif.`]]},
R24:{q:R`Calcule le déterminant de $\begin{pmatrix}2&3\\4&5\end{pmatrix}$.`,h:R`$ad-bc$.`,g:[[R`2\times5-4\times3`,R`Produit en croix.`],[R`=10-12=-2`,R`Résultat.`]]},
R29:{q:R`Calcule par Sarrus le déterminant de $\begin{pmatrix}2&1&0\\1&-1&3\\3&2&1\end{pmatrix}$.`,h:R`Recopie les deux premières colonnes.`,
 g:[[R`2\times(-1)\times1+1\times3\times3+0\times1\times2=7`,R`Les trois diagonales descendantes.`],[R`3\times(-1)\times0+2\times3\times2+1\times1\times1=13`,R`Les trois diagonales montantes.`],[R`\det A=7-13=-6`,R`Descendantes moins montantes.`]]},
R30:{q:R`Calcule le déterminant d'une matrice $3\times3$ triangulaire (supérieure ou inférieure).`,h:R`Dans Sarrus, repère les produits qui contiennent un zéro.`,
 g:[[R`\begin{vmatrix}a_{1,1}&a_{1,2}&a_{1,3}\\0&a_{2,2}&a_{2,3}\\0&0&a_{3,3}\end{vmatrix}`,R`Sous la diagonale il n'y a que des zéros.`],[R`=a_{1,1}a_{2,2}a_{3,3}`,R`Les cinq autres produits de Sarrus contiennent un de ces zéros.`],[R`\text{triangulaire inférieure : même résultat}`,R`Même raison, avec les zéros au-dessus.`]]},
R37:{q:R`Calcule les aires orientées : $\begin{vmatrix}0&2\\\frac32&0\end{vmatrix}$, $\begin{vmatrix}2&0\\\frac12&1\end{vmatrix}$, $\begin{vmatrix}2\cos\theta&-2\sin\theta\\2\sin\theta&2\cos\theta\end{vmatrix}$, $\begin{vmatrix}2&\frac12\\\frac12&2\end{vmatrix}$.`,h:R`$ad-bc$ à chaque fois, puis regarde la figure.`,
 g:[[R`0\times0-2\times\tfrac32=-3`,R`Rectangle $\frac32\times2$, parcouru dans le sens indirect.`],[R`2\times1-0=2`,R`Base $1$ (sur l'axe vertical) fois hauteur $2$.`],[R`4\cos^2\theta+4\sin^2\theta=4`,R`Carré de côté $2$ tourné : l'aire ne dépend pas de $\theta$.`],[R`4-\tfrac14=\tfrac{15}4`,R`Parallélogramme penché, sens direct.`]]},
R43:{q:R`Calcule par le produit mixte le déterminant de $\begin{pmatrix}1&1&-1\\0&1&1\\1&0&0\end{pmatrix}$.`,h:R`$\vec u\cdot(\vec v\wedge\vec w)$ avec les trois colonnes.`,
 g:[[R`\vec u=(1,0,1),\ \vec v=(1,1,0),\ \vec w=(-1,1,0)`,R`Les trois colonnes.`],[R`\vec v\wedge\vec w=(0,\,0,\,2)`,R`Produit vectoriel des deux dernières.`],[R`\vec u\cdot(\vec v\wedge\vec w)=1\times0+0\times0+1\times2=2`,R`Produit scalaire avec la première.`]]},
R45:{q:R`Calcule $\det_{\mathcal B}\big(2e_2,\frac32e_1\big)$. Que devient un volume si on double les trois vecteurs ? Et si le premier vecteur est une somme ?`,h:R`Sors les facteurs, un vecteur à la fois.`,
 g:[[R`\det_{\mathcal B}(2e_2,\tfrac32e_1)=2\times\tfrac32\det_{\mathcal B}(e_2,e_1)=-3`,R`Deux facteurs sortent ; $(e_2,e_1)$ est indirecte.`],[R`\det_{\mathcal B}(2\vec u,2\vec v,2\vec w)=2^3\det_{\mathcal B}(\vec u,\vec v,\vec w)`,R`Un facteur $2$ par vecteur : le volume est multiplié par $8$.`],[R`\det_{\mathcal B}(\vec u+\vec u',\vec v)=\det_{\mathcal B}(\vec u,\vec v)+\det_{\mathcal B}(\vec u',\vec v)`,R`Les deux parallélogrammes accolés ont les mêmes aires réunies.`]]}
});

METHODES({
R27:{ex:["R29"],h:R`Recopie deux colonnes et suis les diagonales.`,t:R`À utiliser **uniquement** en taille $3$, surtout quand les coefficients sont des nombres simples.<p>Si une ligne ou une colonne a beaucoup de zéros, un développement est souvent plus rapide. Le piège : appliquer Sarrus en taille $4$.`}
});
// Figures des énoncés
// parallélépipède : u, v, w sont les trois arêtes, déjà projetées sur le plan
const D1B=(u,v,w,noms,dire)=>{const P=(a,b,c)=>[a*u[0]+b*v[0]+c*w[0],a*u[1]+b*v[1]+c*w[1]],K=[0,1,2,3,4,5,6,7].map(i=>P(i&1,i>>1&1,i>>2&1)),xs=K.map(p=>p[0]),ys=K.map(p=>p[1]);
return D1(Math.min(...xs)-.7,Math.max(...xs)+1,Math.min(...ys)-.6,Math.max(...ys)+.6,62,o=>[
...[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]].map(f=>o.p(f.map(i=>K[i]),'var(--red)',.05)),
...[u,v,w].map(e=>o.a([0,0],e,'var(--red)')),
...[u,v,w].map((e,i)=>o.t([e[0]+(i===0?.35:-.35),e[1]+(i===0?-.15:.15)],noms[i])),
dire?o.t([(u[0]+v[0]+w[0])/2,(u[1]+v[1]+w[1])/2],dire):''])};
FG["determinants-5-p1-1"]=()=>D1(-2,2,-1.5,1.5,55,o=>[o.l([-.6,.5],[.6,-.5],'var(--red)',0,28).replace('stroke-width="28"','stroke-width="28" stroke-opacity=".3" stroke-linecap="round"'),o.l([-.6,-.5],[.6,.5],'var(--mut)',0,28).replace('stroke-width="28"','stroke-width="28" stroke-opacity=".4" stroke-linecap="round"'),
o.t([-.6,.5],'a'),o.t([.6,.5],'b'),o.t([-.6,-.5],'c'),o.t([.6,-.5],'d'),o.t([1.05,-.55],'⊕','var(--red)'),o.t([1.05,.55],'⊖','var(--ink)')]);
FG["determinants-7-p1-1"]=()=>D1P([3,0],[1.2,1.8],'u','v');
FG["determinant-2-p4-2"]=()=>D1(-.5,7,-1.2,2.7,62,o=>[o.p([[0,0],[2.2,.6],[2.5,1.9],[.3,1.3]],'var(--red)',.18),o.a([0,0],[2.2,.6],'var(--red)'),o.a([0,0],[.3,1.3],'var(--red)'),o.t([1.2,-.05],'x₁'),o.t([-.2,.75],'x₂'),o.t([1.35,.98],'+A'),o.t([.55,.45],'θ ↺'),
o.p([[3.8,2],[5.6,1.35],[6,-.4],[4.2,.25]],'var(--mut)',.25),o.a([3.8,2],[5.6,1.35]),o.a([3.8,2],[4.2,.25]),o.t([4.85,2],'x₁'),o.t([3.7,1],'x₂'),o.t([5,.75],'−A'),o.t([4.35,1.45],'θ ↻')]);
const D1V=(A,B,na,nb,dire)=>D1(-2.4,4.6,-1.3,4.4,50,o=>{const s=[o.l([-2.2,0],[4.4,0],'var(--mut)',0,1),o.l([0,-1.1],[0,4.2],'var(--mut)',0,1)];
[-2,-1,1,2,3,4].forEach(i=>s.push(o.t([i,-.3],i,'var(--mut)')));[1,2,3,4].forEach(i=>s.push(o.t([-.25,i],i,'var(--mut)')));
const C=[A[0]+B[0],A[1]+B[1]];s.push(o.p([[0,0],A,C,B],'var(--red)',.14),o.a([0,0],A,'var(--red)'),o.a([0,0],B,'var(--red)'),o.t([A[0]/2-.3,A[1]/2],na),o.t([B[0]/2+.2,B[1]/2-.3],nb),o.t([C[0]/2,C[1]/2],dire),o.t([2.5,3.9],'aire géométrique (positive)'));return s});
FG["determinants-8-p2-1"]=()=>D1V([-1,2],[3,1],'u','v','|det(A)|');
FG["determinants-5-p2-4"]=()=>D1R(o=>[o.p([[0,0],[4.6,.62],[5.42,3.13],[.82,2.51]],'var(--red)',.14),o.a([0,0],[4.6,.62],'var(--red)'),o.a([0,0],[.82,2.51],'var(--red)'),o.t([5,.65],'v₁'),o.t([.8,2.9],'v₂')]);
FG["determinants-7-p2-1"]=()=>D1B([3,0],[1.1,1.05],[.7,2],['u','v','w']);
FG["determinants-5-p3-1"]=()=>D1B([3.4,.45],[.8,.75],[.6,1.85],['v₁','v₂','v₃']);
FG["determinant-2-p4-3"]=()=>D1B([.8,-1.05],[2.4,-.55],[1.6,1.85],['x₁','x₂','x₃'],'+V');
FG["determinants-8-p3-1"]=()=>D1B([.35,2.3],[1.15,-.4],[-3.2,-.95],['u','v','w'],'|det(A)|');
FG["determinants-6-p1-2"]=()=>D1(-1,7,-.9,2.3,62,o=>{const P=(x,y)=>[x,y],c='var(--red)';return [
o.p([P(0,0),P(1.8,0),P(2.4,1.2),P(.6,1.2)],c,.1,1),o.a([0,0],[1.8,0],c),o.a([0,0],[.6,1.2],c),o.t([2.1,0],'e₁'),o.t([.3,1.35],'e₂'),
o.p([[4,.3],[5.8,.3],[6.4,1.5],[4.6,1.5]],c,.08,1),o.p([[4,.3],[5.8,.3],[5.3,0],[3.5,0]],c,.3,1),o.p([[4,.3],[4.6,1.5],[4.1,1.2],[3.5,0]],c,.18,1),
o.a([4,.3],[5.8,.3],c),o.a([4,.3],[4.6,1.5],c),o.a([4,.3],[3.5,0],c),o.t([6.15,.35],'e₁'),o.t([4.35,1.75],'e₂'),o.t([3.35,-.3],'e₃')]});
