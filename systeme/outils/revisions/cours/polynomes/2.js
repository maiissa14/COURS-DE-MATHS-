// ---- Partie II ----
COURS({
R57e:{t:R`L'idée à retenir : avec les polynômes, on peut refaire toute l'arithmétique des entiers. Un polynôme peut en diviser un autre, on peut poser une division avec un reste, parler de diviseurs communs… Le rôle de la « taille » d'un entier est joué par le **degré**. Dans ce chapitre, on suit surtout la seconde piste, celle des racines.`},
R58:{h:"Comme pour les entiers : $3$ divise $12$ parce que $12=3\\times4$.",
l:[
[R`B\mid A`,R`On lit « $B$ divise $A$ ». Attention au sens : c'est $B$ le diviseur, et $A$ qu'on découpe.`],
[R`\exists Q\in\K[X],\quad A=BQ`,R`Pour prouver que $B$ divise $A$, il suffit de trouver **un** polynôme $Q$ qui convient.`],
[R`Q\in\K[X]`,R`$Q$ doit être un polynôme. On peut toujours écrire $A=B\times\frac AB$, mais $\frac AB$ n'est pas forcément un polynôme : c'est toute la question.`],
[R`X^2-1=(X-1)\z{(X+1)}`,R`Exemple : $X-1$ divise $X^2-1$, avec $Q=X+1$. On dit aussi que $X^2-1$ est un multiple de $X-1$.`]]},
R59:{h:R`Si $A=BQ_1=BQ_2$, que dire de $Q_1$ et $Q_2$ ? Et si $B=0$ ?`,p:"Écris deux quotients possibles, soustrais, et utilise l'intégrité.",
g:[
[R`A=BQ_1\quad\text{et}\quad A=BQ_2`,R`On suppose $B\neq0$ et on imagine qu'il y a deux quotients. On veut montrer que c'est le même.`],
[R`BQ_1\z{-BQ_2}=0`,R`Les deux valent $A$ : leur différence est nulle.`],
[R`(Q_1-Q_2)\,B=0`,R`On met $B$ en facteur.`],
[R`Q_1-Q_2=0`,R`Un produit nul a un facteur nul (théorème~\ref{e:R46}). Ce n'est pas $B$, donc c'est $Q_1-Q_2$.`],
[R`Q_1=Q_2`,R`Le quotient est unique. Si $B=0$, au contraire, $A=0\times Q=0$ quel que soit $Q$ : tous les $Q$ conviennent, donc le mot « quotient » n'a plus de sens.`]]},
R61:{h:R`Un diviseur de $A$ peut-il avoir un degré plus grand que $A$ ?`,p:R`Écris $A=BQ$ et passe aux degrés.`,
g:[
[R`A=BQ\quad\text{avec }Q\neq0`,R`$B$ divise $A$, donc un tel $Q$ existe. Il n'est pas nul, sinon $A$ serait nul aussi.`],
[R`\deg(A)=\deg(B)+\deg(Q)`,R`Degré d'un produit (théorème~\ref{e:R37}).`],
[R`\z{\deg(Q)\geqslant0}`,R`Comme $Q\neq0$, son degré est un entier positif ou nul.`],
[R`\deg(A)\geqslant\deg(B)`,R`On a ajouté à $\deg(B)$ un nombre positif. Un diviseur n'est donc jamais « plus gros » que ce qu'il divise.`],
[R`\deg(B)>\deg(A)\implies A=0`,R`C'est la même phrase retournée (contraposée). Elle sert souvent à prouver qu'un polynôme est nul.`]]},
R62:{h:R`Si $3$ divise $12$ et $9$, que dire de $5\times12+2\times9$ ?`,p:R`Écris $A=DC$ et $B=DE$, puis mets $D$ en facteur.`,
g:[
[R`A=DC,\qquad B=DE`,R`On traduit les deux hypothèses. On prend deux lettres différentes, $C$ et $E$, car les quotients n'ont pas de raison d'être égaux.`],
[R`AU+BV=\z{D}CU+\z{D}EV`,R`On remplace $A$ et $B$. $D$ apparaît dans les deux termes.`],
[R`=D\,\z{(CU+EV)}`,R`On met $D$ en facteur. La parenthèse est un polynôme, donc $D$ divise $AU+BV$.`]]},
R63:{h:"On peut multiplier deux divisibilités entre elles.",p:R`Écris $A=BQ_1$ et $C=DQ_2$, puis multiplie.`,
g:[
[R`A=BQ_1,\qquad C=DQ_2`,R`On traduit $B\mid A$ et $D\mid C$.`],
[R`AC=BQ_1DQ_2=\z{(BD)}(Q_1Q_2)`,R`On multiplie les deux égalités et on change l'ordre des facteurs. $AC$ est bien $BD$ fois un polynôme.`],
[R`A^k=(BQ_1)^k=B^k\,Q_1^k`,R`Même chose avec une puissance : la puissance d'un produit est le produit des puissances. Donc $B^k\mid A^k$.`]]},
R64:{h:R`Un nombre non nul peut passer d'un facteur à l'autre.`,p:R`Fais apparaître $\lambda\times\lambda^{-1}$ dans $A=BQ$.`,
g:[
[R`A=BQ`,R`On part de l'hypothèse $B\mid A$.`],
[R`A=\z{\lambda\lambda^{-1}}BQ`,R`$\lambda\lambda^{-1}=1$ : on n'a rien changé. C'est possible car $\lambda\neq0$.`],
[R`A=(\lambda B)\,(\lambda^{-1}Q)`,R`On donne $\lambda$ à $B$ et $\lambda^{-1}$ à $Q$. Donc $\lambda B$ divise $A$. Par exemple, $X-1$ divise $X^2-1$, donc $2X-2$ aussi : $X^2-1=(2X-2)\left(\frac12X+\frac12\right)$.`]]},
R65:{h:"Deux propriétés : l'une avec un seul polynôme, l'autre avec trois.",p:"Pour la transitivité, enchaîne les deux égalités.",
g:[
[R`A=A\times1`,R`**Réflexivité.** Tout polynôme se divise lui-même, avec le quotient $1$.`],
[R`B=AQ_1,\qquad C=BQ_2`,R`**Transitivité.** On traduit $A\mid B$ et $B\mid C$.`],
[R`C=\z{AQ_1}\,Q_2=A\,(Q_1Q_2)`,R`On remplace $B$ par $AQ_1$ dans la seconde égalité. $C$ est donc un multiple de $A$ : la divisibilité se transmet.`]]},
R66:{h:R`Chez les entiers, si $a\mid b$ et $b\mid a$, alors $a=\pm b$. Et ici ?`,p:R`Écris $A=BP$ et $B=AQ$, puis combine pour trouver $PQ$.`,
t:R`Deux polynômes associés sont « les mêmes, à un nombre près » : $X-1$ et $5X-5$, par exemple. Pour la divisibilité, ils sont indiscernables : ils ont exactement les mêmes diviseurs et les mêmes multiples.`,
g:[
[R`A=\lambda B\implies B=\tfrac1\lambda A`,R`**Sens facile.** $\lambda\neq0$, donc on peut revenir en arrière. Chacun est un multiple de l'autre.`],
[R`A=BP,\qquad B=AQ`,R`**Sens difficile.** On suppose que chacun divise l'autre.`],
[R`B=\z{(BP)}Q=B(PQ)`,R`On remplace $A$ par $BP$ dans la seconde égalité.`],
[R`B\,(1-PQ)=0\implies PQ=1`,R`Si $B\neq0$, on peut simplifier par $B$ grâce à l'intégrité. (Si $B=0$, alors $A=0$ aussi, et $\lambda=1$ convient.)`],
[R`\deg(P)+\deg(Q)=\deg(1)=0`,R`On passe aux degrés. Deux entiers positifs dont la somme est $0$ sont tous les deux nuls.`],
[R`P=\lambda\in\K^*,\qquad A=\lambda B`,R`$P$ est de degré $0$ : c'est une constante non nulle. On l'appelle $\lambda$, et c'est fini.`]]},
R67:{h:R`Parmi tous les $\lambda B$, avec $B\neq0$, combien sont unitaires ?`,p:R`Les deux polynômes sont associés : compare leurs coefficients dominants.`,
t:R`« Relation d'ordre » veut dire : réflexive, transitive, et antisymétrique (si chacun divise l'autre, ils sont égaux). Sur tous les polynômes, l'antisymétrie est fausse à cause des $\lambda$. En ne gardant que les polynômes unitaires, on choisit un seul représentant dans chaque famille $\{\lambda B\}$, et le problème disparaît. C'est comme se limiter aux entiers positifs dans $\Z$.`,
g:[
[R`A=\lambda B,\quad\lambda\in\K^*`,R`La réflexivité et la transitivité sont déjà connues. Pour l'antisymétrie, on suppose $A\mid B$ et $B\mid A$ : ils sont associés (théorème~\ref{e:R66}).`],
[R`B=0\implies A=0`,R`Premier cas : les deux sont nuls, donc égaux.`],
[R`\z{1}=\lambda\times\z{1}`,R`Second cas : $B\neq0$, donc $A\neq0$, et les deux sont unitaires. On compare les coefficients dominants dans $A=\lambda B$.`],
[R`\lambda=1,\qquad A=B`,R`Il n'y a plus de choix possible pour $\lambda$.`]]},
R68:{h:R`Comme $17=5\times3+2$, avec un reste plus petit que le diviseur. Que veut dire « plus petit » pour des polynômes ?`,
p:R`Unicité : étudie le degré de $(Q_1-Q_2)B=R_2-R_1$. Existence : élimine le terme dominant de $A$, puis recommence.`,
l:[
[R`B\neq0`,R`On ne divise pas par le polynôme nul, comme on ne divise pas par $0$.`],
[R`A=BQ+R`,R`On fait entrer $B$ dans $A$ le plus possible : $Q$ fois. Ce qui reste s'appelle $R$.`],
[R`\deg(R)<\deg(B)`,R`Pour les entiers, le reste est plus petit que le diviseur. Pour les polynômes, « plus petit » se mesure avec le **degré**. Sans cette condition, il y aurait plein de couples possibles, comme $A=B\times0+A$.`],
[R`\text{unique couple }(Q,R)`,R`Quelle que soit la méthode utilisée, on tombe toujours sur le même quotient et le même reste. Si tu en trouves un par une astuce, c'est le bon.`]],
g:[
[R`BQ_1+R_1=BQ_2+R_2`,R`**Unicité.** On suppose que deux couples conviennent.`],
[R`(Q_1-Q_2)B=R_2-R_1`,R`On regroupe les quotients d'un côté, les restes de l'autre.`],
[R`\deg(R_2-R_1)\z{<}\deg(B)`,R`À droite, les deux restes ont un degré plus petit que $\deg(B)$, donc leur différence aussi.`],
[R`\deg(Q_1-Q_2)+\deg(B)<\deg(B)`,R`À gauche, le degré du produit est la somme des degrés. On retire $\deg(B)$ des deux côtés : $\deg(Q_1-Q_2)<0$.`],
[R`Q_1=Q_2,\qquad R_1=R_2`,R`Un seul polynôme a un degré négatif : le polynôme nul. Les quotients sont égaux, donc les restes aussi.`],
[R`\deg(A)<\deg(B)\implies Q=0,\ R=A`,R`**Existence.** On raisonne sur le degré de $A$. Si $A$ est déjà plus petit que $B$, il n'y a rien à faire.`],
[R`A_1=A-\z{\frac{a_n}{b_m}X^{n-m}}B`,R`Sinon, on note $a_nX^n$ et $b_mX^m$ les termes dominants. On multiplie $B$ par ce qu'il faut pour obtenir exactement $a_nX^n$, puis on soustrait.`],
[R`\deg(A_1)<\deg(A)`,R`Les deux termes en $X^n$ sont identiques, ils disparaissent. $A_1$ est plus petit que $A$ : l'hypothèse de récurrence s'applique, et $A_1=BQ_1+R$.`],
[R`A=B\Bigl(Q_1+\frac{a_n}{b_m}X^{n-m}\Bigr)+R`,R`On remonte à $A$. Ce raisonnement est exactement la division posée : on enlève le terme dominant, on recommence, et on s'arrête quand le degré est trop petit.`]]},
R70e:{t:R`Pour $B$ de degré $2$, le reste est de degré au plus $1$ : il s'écrit toujours $aX+b$. Pour $B$ de degré $3$ : $aX^2+bX+c$. C'est très utile : avant même de calculer, on connaît la **forme** du reste, et le nombre d'inconnues est égal à $\deg(B)$.`},
R75:{h:R`$12$ est divisible par $3$ parce que le reste est… ?`,p:R`Dans un sens, lis $A=BQ+0$. Dans l'autre, utilise l'unicité.`,
g:[
[R`R=0\implies A=BQ+0=BQ`,R`Si le reste est nul, l'égalité de la division dit exactement que $B$ divise $A$.`],
[R`A=BQ=BQ+\z{0}`,R`Dans l'autre sens, on suppose que $B$ divise $A$, et on ajoute un $0$.`],
[R`\deg(0)=-\infty<\deg(B)`,R`Ce $0$ respecte la condition sur le degré du reste. $(Q,0)$ est donc **un** couple qui convient.`],
[R`R=0`,R`Comme il n'y en a qu'un (théorème~\ref{e:R68}), le reste est bien $0$.`]]},
R77:{h:R`Si le quotient existe avec des coefficients complexes, peut-il être vraiment complexe ?`,p:R`Fais la division dans $\R[X]$ : c'est aussi une division dans $\C[X]$.`,
t:R`On pourrait imaginer qu'un polynôme réel $B$ divise $A$ grâce à un quotient avec des $i$ dedans, sans le diviser dans $\R[X]$. Ce théorème dit que cela n'arrive jamais. On a donc le droit de passer par les complexes pour prouver une divisibilité entre polynômes réels.`,
g:[
[R`A=BQ+R,\quad Q,R\in\R[X]`,R`On suppose $B\neq0$ et on divise dans $\R[X]$ : tout est réel.`],
[R`Q,R\in\C[X]`,R`Un réel est aussi un complexe. La même égalité est donc une division dans $\C[X]$, avec la même condition de degré.`],
[R`\text{même quotient, même reste}`,R`La division dans $\C[X]$ est unique : c'est forcément celle qu'on vient d'écrire.`],
[R`B\mid A\text{ dans }\C[X]\iff R=0\iff B\mid A\text{ dans }\R[X]`,R`Diviser, c'est avoir un reste nul. Le reste est le même des deux côtés, donc les deux affirmations sont équivalentes. Si $B=0$, les deux veulent dire $A=0$.`]]}
});
EXEMPLES({
R60:{q:R`Montrer que $B=(X-1)(X-2)$ divise $A=(X-1)^2(X-2)(X^2+X+1)$.`,h:"Barre dans $A$ les facteurs de $B$ : que reste-t-il ?",
t:R`Quand tout est factorisé, il n'y a rien à calculer. On cherche les facteurs de $B$ dans $A$ : il faut un $X-1$ (il y en a deux) et un $X-2$ (il y en a un). Ce qui n'a pas servi est le quotient : $(X-1)(X^2+X+1)$.`},
R72:{q:R`Effectuer la division euclidienne de $2X^5-3X^4+3X^3+5X+1$ par $X^2+2$.`,h:R`Par quoi multiplier $X^2$ pour obtenir $2X^5$ ?`,v:divi([1,5,0,3,-3,2],[2,0,1])},
R73:{q:R`Effectuer la division euclidienne de $X^4-5X^3+6X-2$ par $X^2-2$.`,h:R`N'oublie pas la place vide du terme en $X^2$.`,v:divi([-2,6,0,-5,1],[-2,0,1])},
R74:{q:R`Déterminer le quotient et le reste de la division euclidienne de $2X^4+7X^3+11X^2+9X-2$ par $X^2+2X+3$.`,h:R`Le quotient est de degré $4-2=2$. Son premier terme est $2X^2$.`,v:divi([-2,9,11,7,2],[3,2,1])}
});
METHODES({
R71:{ex:["R72","R73","R74"],h:"Même geste que pour des entiers : on élimine le plus gros morceau, puis on recommence.",v:divi([5,-3,1,2],[-1,1])},
R76:{h:"Que doit valoir le reste ?",t:R`C'est la méthode à utiliser quand on ne voit pas de factorisation. Par exemple, $X^2-1$ divise-t-il $X^4+X^3-X-1$ ? On pose la division : le quotient est $X^2+X+1$ et le reste est $0$, donc oui. Si on connaît les racines du diviseur, il y a plus rapide : vérifier que ce sont aussi des racines de l'autre (partie III).`}
});
// Sous l'énoncé, on explique l'énoncé (la preuve a sa propre explication)
COURS({
R59:{t:R`Quand $B$ divise $A$, on a envie de parler **du** quotient, comme pour $12=3\times4$. L'énoncé dit que c'est permis dès que $B\neq0$ : il n'y a qu'un seul $Q$ possible.<p>Pour $B=0$, $A=0\times Q$ vaut toujours $0$ : tous les $Q$ conviennent, donc le mot « quotient » n'a plus de sens. C'est pour cela qu'on suppose presque toujours $B\neq0$.`},
R61:{t:R`Un diviseur n'est jamais plus grand que ce qu'il divise, et pour un polynôme, « grand » se mesure avec le degré. Un polynôme de degré $2$ ne peut donc pas avoir de diviseur de degré $3$.<p>Le second point est le plus utile dans les exercices : si on montre qu'un polynôme de degré $5$ divise $A$, alors que $A$ est de degré au plus $4$, on peut conclure $A=0$.`},
R62:{t:R`Si $D$ divise deux polynômes, il divise tout ce qu'on peut fabriquer avec eux en multipliant et en additionnant. Exemple : $X-1$ divise $X^2-1$ et $X^2-X$, donc il divise aussi leur différence, $X-1$.<p>Dans les exercices, on choisit $U$ et $V$ pour faire disparaître les termes gênants et obtenir quelque chose de simple.`},
R63:{t:R`On peut multiplier deux divisibilités entre elles : comme $2\mid6$ et $5\mid10$ donnent $10\mid60$. Avec des polynômes : $X-1$ divise $X^2-1$, donc $(X-1)^3$ divise $(X^2-1)^3$.<p>Piège : on ne peut pas faire pareil en gardant le même $A$. $X$ divise $X$ et $X$ divise $X$, mais $X^2$ ne divise pas $X$.`},
R64:{t:R`Les constantes non nulles ne comptent pas dans la divisibilité. Puisque $X-1$ divise $X^2-1$, les polynômes $2X-2$, $-X+1$ et $\frac X3-\frac13$ le divisent aussi.<p>Conséquence pratique : on peut toujours remplacer un diviseur par sa version unitaire, plus simple à manipuler.`},
R65:{t:R`Deux réflexes que tu as déjà avec les entiers. **Réflexivité** : tout polynôme se divise lui-même. **Transitivité** : la divisibilité se transmet, comme $3\mid6$ et $6\mid24$ donnent $3\mid24$. Ici : $X-1$ divise $X^2-1$, qui divise $X^4-1$, donc $X-1$ divise $X^4-1$.`},
R75:{t:R`C'est un test : pour savoir si $B$ divise $A$, on pose la division et on regarde le reste. Reste nul : oui. Reste non nul : non, et on est sûr qu'aucune autre écriture ne marchera.<p>C'est la même chose qu'avec les entiers : $17=5\times3+2$, le reste n'est pas nul, donc $5$ ne divise pas $17$.`}
});
