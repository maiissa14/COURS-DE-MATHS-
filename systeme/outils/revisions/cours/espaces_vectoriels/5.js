// ---- Partie V ----
(()=>{
const S=(w,h,body,max)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${max||w}px">${body}</svg>`;
const T=(x,y,s,c)=>`<text x="${x}" y="${y}" font-size="22" fill="${c||"var(--ink)"}">${s}</text>`;
const L=(a,b,c,d,col,w,dash)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col||"var(--ink)"}" stroke-width="${w||3}"${dash?' stroke-dasharray="3 9"':""}/>`;
const plan_=x=>`<polygon points="${x+9},224 ${x+145},88 ${x+417},88 ${x+281},224" fill="none" stroke="var(--mut)" stroke-width="2"/>`+T(x+38,216,"𝒢");
const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="6" fill="var(--red)"/>`;
FG["ev-p25-2"]=()=>S(1250,292,
 plan_(0)+L(43,156,383,54)+T(311,52,"ℱ")
 +plan_(408)+L(485,173,724,122)+dot(553,159)+T(545,142,"a")+T(694,115,"ℱ")
 +plan_(817)+L(1098,20,1030,156)+L(1030,156,996,224,"var(--ink)",3,1)+L(996,224,963,290)+dot(1030,156)+T(1052,162,"a")+T(1056,22,"ℱ"),900);
const Q={x:[-3,3],y:[-3,3]};
const droites=(a)=>cb(a.map(f=>[f]),[],Q);

COURS({
R192:{h:R`On ajoute toujours le même vecteur.`,t:R`La translation $t_a$ ajoute $a$ à chaque vecteur.`,
 v:[[plan([[1,0,"x"]],{}),R`Un point $x$.`],
    [plan([[1,0,"x"],[1,2,"a+x"]],{}),R`On ajoute $a=(0,2)$.`],
    [R`t_a:x\mapsto a+x`,R`Toute figure est déplacée en bloc, sans tourner ni s'agrandir.`],
    [R`t_a(0_E)=a`,R`Si $a\neq0$, $t_a$ déplace $0$ : ce n'est pas linéaire.`]]},
R193:{h:R`Que fait-on en translatant deux fois ?`,t:R`Composer deux translations, c'est translater de la somme ; l'inverse de $t_a$ est $t_{-a}$.`,
 v:[[R`x`,R`Un point.`],
    [R`t_b(x)=b+x`,R`D'abord $t_b$.`],
    [R`t_a(t_b(x))=a+b+x=t_{a+b}(x)`,R`Puis $t_a$ : en tout on a ajouté $a+b$.`],
    [R`t_{-a}(t_a(x))=x`,R`Revenir en arrière : $t_{-a}$. L'ordre ne compte pas.`]],
 p:R`Applique les deux composées à un $x$ quelconque.`,
 g:[[R`(t_a\circ t_b)(x)=a+(b+x)`,R`Définition.`],
    [R`=(a+b)+x=t_{a+b}(x)`,R`Associativité.`],
    [R`t_{a+b}=t_{b+a}=t_b\circ t_a`,R`Commutativité de $+$.`],
    [R`t_a\circ t_{-a}=t_0=\mathrm{Id}_E=t_{-a}\circ t_a`,R`Donc $t_a$ est bijective, de réciproque $t_{-a}$.`]]},
R194:{h:R`Translate un sous-espace.`,t:R`$a+F$ est le sous-espace $F$ déplacé par $a$.`,
 v:[[droites([x=>x/2]),R`Une droite $F$ passant par $0$.`],
    [droites([x=>x/2,x=>x/2+2]),R`On ajoute $a=(0,2)$ à tous ses points.`],
    [R`a+F=\{a+f\mid f\in F\}`,R`On obtient une droite parallèle.`]]},
R194e:{t:R`$x\in a+F$ exactement quand $x-a\in F$ : très pratique pour tester.`},
R195:{h:R`Contient-il $0$ ?`,t:R`$a+F$ n'est un sous-espace que si $a\in F$, et alors $a+F=F$.`,
 v:[[droites([x=>x/2+2]),R`Une droite décalée évite $0$ : pas un sous-espace.`],
    [droites([x=>x/2]),R`Si $a$ est sur $F$, la droite reste la même.`],
    [R`a+F=F\iff a\in F`,R`Règle.`]],
 p:R`Regarde où est $0_E$.`,
 g:[[R`a+F\ \text{sous-espace}\Rightarrow0_E\in a+F`,R`Il contient le vecteur nul.`],
    [R`0_E=a+f,\ f\in F\Rightarrow a=-f\in F`,R`$F$ est stable par opposé.`],
    [R`a\in F\Rightarrow a+f\in F`,R`Réciproque : $a+F\subset F$.`],
    [R`f=a+(f-a),\ f-a\in F`,R`Donc $F\subset a+F$.`],
    [R`a+F=F`,R`C'est un sous-espace.`]]},
R196:{h:R`Qu'est-ce qui identifie une droite décalée ?`,t:R`Deux ensembles $a+F$ et $a'+F'$ sont égaux quand ils ont la même direction et que $a'-a$ est dans celle-ci.`,
 v:[[droites([x=>x/2+1]),R`La droite $a+F$ avec $a=(0,1)$.`],
    [cb([[x=>x/2+1]],[[0,1,"a"],[2,2,"a'"]],Q),R`On peut prendre un autre point $a'$.`],
    [R`a'-a=(2,1)\in F`,R`La différence est dans la direction.`],
    [R`a+F=a'+F'\iff F=F',\ a'-a\in F`,R`La direction est unique, pas le point de départ.`]],
 p:R`Montre d'abord que les directions sont égales.`,
 g:[[R`a'\in a+F\Rightarrow a'-a\in F`,R`Sens direct.`],
    [R`a-a'\in F'`,R`Par symétrie.`],
    [R`x'\in F'\Rightarrow a'+x'=a+x,\ x\in F`,R`Car $a'+x'\in a'+F'=a+F$.`],
    [R`x'=(a-a')+x\in F`,R`Donc $F'\subset F$, et de même $F\subset F'$.`],
    [R`x\in a+F:\ x=a+y=a'+(a-a'+y)`,R`Réciproque avec $F=F'$, $a'-a\in F$.`],
    [R`a-a'+y\in F'\Rightarrow x\in a'+F'`,R`Inclusion, et l'autre par symétrie.`]]},
R197:{h:R`Un point et une direction.`,t:R`Un sous-espace affine est un sous-espace vectoriel décalé : $a+F$ ; $F$ est sa direction.`,
 v:[[cb([[x=>x/2+1]],[[0,1,"a"]],Q),R`Un point $a$.`],
    [droites([x=>x/2,x=>x/2+1]),R`Une direction $F$.`],
    [R`\mathcal V=a+F`,R`Le sous-espace affine passant par $a$.`],
    [R`\mathcal V\ \text{a une seule direction}`,R`$a$ peut changer, $F$ non.`]]},
R198e:{t:R`Un sous-espace affine n'est jamais vide. Un point seul $\{a\}$ en est un, de direction $\{0_E\}$.`},
R199:{h:R`Change le point de base.`,t:R`N'importe quel point de $\mathcal V$ peut servir de point de départ.`,
 v:[[cb([[x=>x/2+1]],[[0,1,"a"]],Q),R`$\mathcal V=a+F$.`],
    [cb([[x=>x/2+1]],[[-2,0,"a'"]],Q),R`On prend un autre point de $\mathcal V$.`],
    [R`\mathcal V=a'+F`,R`Même droite.`]],
 p:R`Utilise le lemme d'égalité.`,
 g:[[R`a'\in\mathcal V=a+F`,R`Point choisi.`],
    [R`a'-a\in F`,R`Remarque de la définition.`],
    [R`\mathcal V=a'+F`,R`Théorème~\ref{e:R196}.`]]},
R200:{h:R`Que doit être la direction ?`,t:R`Une droite affine a pour direction une droite vectorielle.`,
 v:[[R`F=\operatorname{Vect}(u),\ u\neq0`,R`La direction.`],
    [R`a+\lambda u,\ \lambda\in\K`,R`Tous les points de la droite.`],
    [cb([[x=>x/2+1]],[[0,1,"a"],[2,2,"a+u"]],Q),R`Le point de départ et le vecteur directeur.`]]},
R203:{h:R`Si elle n'est pas vide, prends un point commun.`,t:R`L'intersection de deux sous-espaces affines est vide, ou un sous-espace affine de direction $F\cap G$.`,
 v:[[droites([x=>x/2+1,x=>x/2-1]),R`Deux droites parallèles : intersection vide.`],
    [cb([[x=>x],[x=>-x+2]],[[1,1,"a"]],Q),R`Deux droites qui se croisent : un point, direction $\{0\}$.`],
    [R`\mathcal V\cap\mathcal W=a+(F\cap G)`,R`Cas non vide.`],
    [R`\mathcal V\cap\mathcal W=\varnothing`,R`Piège : n'oublie pas ce cas.`]],
 p:R`Traduis l'appartenance avec $x-a$.`,
 g:[[R`a\in\mathcal V\cap\mathcal W`,R`Cas non vide : on prend un point commun.`],
    [R`x\in\mathcal V\iff x-a\in F,\ \ x\in\mathcal W\iff x-a\in G`,R`On peut partir de $a$ pour les deux (théorème~\ref{e:R199}).`],
    [R`x\in\mathcal V\cap\mathcal W\iff x-a\in F\cap G`,R`Les deux conditions à la fois.`],
    [R`\mathcal V\cap\mathcal W=a+(F\cap G)`,R`Sous-espace affine de direction $F\cap G$.`]]},
R205:{h:R`Ajouter des éléments à une partie génératrice.`,t:R`Une partie génératrice engendre $E$, même infinie ; toute partie plus grosse aussi.`,
 v:[[R`A=\{1,X,X^2,\dots\}`,R`Partie infinie de $\K[X]$.`],
    [R`2+X^7`,R`Chaque vecteur utilise un nombre fini d'éléments, qui dépend de lui.`],
    [R`\operatorname{Vect}A=\K[X]`,R`$A$ est génératrice.`],
    [R`A\subset B\Rightarrow\operatorname{Vect}B=E`,R`Ajouter des vecteurs garde la propriété.`]],
 p:R`Vect $B$ contient $A$.`,
 g:[[R`A\subset B\subset\operatorname{Vect}B`,R`Inclusions.`],
    [R`\operatorname{Vect}A\subset\operatorname{Vect}B`,R`Vect $A$ est le plus petit sous-espace contenant $A$ (théorème~\ref{e:R103}).`],
    [R`E\subset\operatorname{Vect}B`,R`Car $\operatorname{Vect}A=E$ : $B$ engendre $E$.`]]},
R206:{h:R`Regarde toutes les familles formées avec ses éléments.`,t:R`Une partie est libre quand la famille de ses éléments l'est.`,
 v:[[[R`A=\{u,v\}`],R`Une partie, sans ordre ni répétition.`],
    [R`(u,v)`,R`La famille correspondante.`],
    [R`\lambda u+\mu v=0\Rightarrow\lambda=\mu=0`,R`Libre.`],
    [R`\varnothing\ \text{libre}`,R`La partie vide aussi.`]]},
R206e:{t:R`La partie vide est libre. Une partie finie est libre quand la famille de ses éléments (deux à deux distincts) l'est.`},
R207e:{t:R`Ne confonds pas famille et partie : $(a,a)$ est liée, mais $\{a,a\}=\{a\}$ est libre si $a\neq0$.`},
R208:{h:R`Traduis les propriétés des familles.`,t:R`Une partie d'une partie libre est libre ; une partie contenant une partie liée est liée.`,
 v:[[[R`\{u,v,w\}\ \text{libre}`],R`Partie libre.`],
    [[R`\{u,v\}\ \text{libre}`],R`Toute sous-partie aussi.`],
    [[R`\{u,2u\}\subset B`],R`Contient une liée.`],
    [R`B\ \text{liée}`,R`Elle est liée.`]],
 p:R`Utilise le résultat sur les sous-familles.`,
 g:[[R`B\subset A,\ A\ \text{libre}`,R`Si $B$ est vide, c'est réglé.`],
    [R`\text{sous-famille finie de }B=\text{sous-famille de }A`,R`Elle est libre : théorème~\ref{e:R145}.`],
    [R`B\ \text{libre}`,R`Définition.`],
    [R`C\subset B\ \text{liée},\ B\ \text{libre}\Rightarrow C\ \text{libre}`,R`Contradiction : $B$ est liée.`]]},
R210:{h:R`Combien de coefficients non nuls ?`,t:R`Le support est l'ensemble des indices où le coefficient est non nul ; presque nulle veut dire support fini.`,
 v:[[[["$n$","$0$","$1$","$2$","$3$","…"],["$\\lambda_n$",["$3$","on"],"$0$",["$5$","on"],"$0$","$0$…"]],R`Ici le support est $\{0,2\}$.`],
    [R`\operatorname{supp}=\{j\mid\lambda_j\neq0\}`,R`Définition du support.`],
    [R`\K^{(I)}`,R`Les familles à support fini.`],
    [R`(1,1,1,\dots)`,R`Piège : la suite constante $1$ n'est pas presque nulle.`]]},
R210e:{t:R`Sur un ensemble fini, toute famille est à support fini.`},
R212:{h:R`La somme doit rester finie.`,t:R`Une combinaison d'une famille quelconque n'utilise qu'un nombre fini de vecteurs.`,
 v:[[R`(1,X,X^2,\dots)`,R`Une famille infinie.`],
    [R`\lambda=(3,0,5,0,0,\dots)`,R`Des coefficients presque tous nuls.`],
    [R`3\cdot1+5X^2`,R`La somme est finie.`],
    [R`\sum_{i\in I}\lambda_ia_i`,R`Écriture générale.`]]},
R212e:{t:R`La somme est finie car les coefficients sont presque tous nuls. Une somme vide vaut $0_E$.`},
R214:{h:R`Comme avec une famille finie, mais avec support fini.`,t:R`$\operatorname{Vect}\mathcal A$ est l'ensemble des combinaisons linéaires (finies) des vecteurs de $\mathcal A$.`,
 v:[[R`\mathcal A=(X^n)_{n\in\N}`,R`Une famille infinie.`],
    [R`1-X+2X^5`,R`Une combinaison finie.`],
    [R`\operatorname{Vect}\mathcal A=\K[X]`,R`On obtient tout.`]],
 p:R`Ramène-toi à une partie.`,
 g:[[R`A=\{a_i\mid i\in I\}`,R`On applique le théorème~\ref{e:R104}.`],
    [R`\lambda\in\K^{(I)}\Rightarrow\sum\lambda_ia_i\in\operatorname{Vect}A`,R`Somme finie d'éléments de $A$.`],
    [R`x=\sum_{k=1}^n\mu_ka_{i_k}`,R`Réciproque pour $x\neq0$ (et $0$ s'obtient avec des zéros).`],
    [R`\lambda_i=\sum_{i_k=i}\mu_k`,R`On regroupe les termes d'un même indice.`],
    [R`x=\sum_{i\in I}\lambda_ia_i`,R`Le support est fini.`]]},
R214e:{t:R`Les sommes sont finies ; pour une famille finie on retrouve la formule habituelle de $\operatorname{Vect}(x_1,\dots,x_n)$.`},
R215:{h:R`Combien de coefficients pour un vecteur ?`,t:R`Une famille infinie engendre $E$ quand chaque vecteur est une combinaison finie de ses vecteurs.`,
 l:[[R`\forall x\in E`,R`Pour chaque vecteur,`],
     [R`\exists(\lambda_i)\in\K^{(I)}`,R`il existe des coefficients, presque tous nuls,`],
     [R`x=\sum_{i\in I}\lambda_ig_i`,R`qui le reconstruisent.`]]},
R218:{h:R`Teste les sous-familles finies.`,t:R`Une famille infinie est libre quand toutes ses sous-familles finies le sont.`,
 v:[[R`(1,X,X^2,\dots)`,R`Famille infinie.`],
    [R`(1,X,X^5)`,R`On teste chaque morceau fini.`],
    [R`\text{toutes libres}\Rightarrow\text{libre}`,R`Définition.`],
    [R`\text{une liée}\Rightarrow\text{liée}`,R`Un seul contre-exemple fini suffit.`]]},
R218e:{t:R`Comme pour les familles finies : une sous-famille d'une famille libre est libre, une sur-famille d'une liée est liée.`},
R222:{h:R`Ramène-toi à une famille finie.`,t:R`Sur une famille libre, même vecteur veut dire mêmes coefficients, même si elle est infinie.`,
 v:[[R`\sum\lambda_ix_i=\sum\mu_ix_i`,R`Deux écritures.`],
    [R`J\ \text{fini}`,R`Seuls un nombre fini d'indices comptent.`],
    [R`\lambda_i=\mu_i`,R`On identifie.`]],
 p:R`Prends la réunion des supports.`,
 g:[[R`J=\operatorname{supp}\lambda\cup\operatorname{supp}\mu`,R`$J$ est fini.`],
    [R`\sum_{i\in J}\lambda_ix_i=\sum_{i\in J}\mu_ix_i`,R`Les autres termes sont nuls.`],
    [R`\lambda_i=\mu_i\ (i\in J)`,R`La sous-famille $(x_i)_{i\in J}$ est libre : théorème~\ref{e:R150}.`],
    [R`i\notin J\Rightarrow\lambda_i=0=\mu_i`,R`Hors de $J$ aussi.`]]},
R223:{h:R`Existence puis unicité.`,t:R`Dans une base infinie, tout vecteur a des coordonnées uniques, presque toutes nulles.`,
 v:[[R`(1,X,X^2,\dots)`,R`Base de $\K[X]$.`],
    [R`P=2-X+3X^4`,R`Un polynôme.`],
    [R`(2,-1,0,0,3,0,\dots)`,R`Ses coordonnées : ses coefficients.`]],
 p:R`Génératrice : existence. Libre : unicité.`,
 g:[[R`x=\sum\lambda_ie_i`,R`La base engendre $E$ (théorème~\ref{e:R215}).`],
    [R`x=\sum\mu_ie_i\Rightarrow\lambda_i=\mu_i`,R`La base est libre : théorème~\ref{e:R222}.`]]}
});

EXEMPLES({
R201:{q:R`Quand un sous-espace affine est-il vectoriel ?`,h:R`Contient-il $0_E$ ?`,
 g:[[R`F=0_E+F`,R`Tout sous-espace est affine, de direction lui-même.`],[R`\mathcal V\ \text{vectoriel}\Rightarrow0_E\in\mathcal V`,R`Sens facile.`],[R`0_E=a+f\Rightarrow a=-f\in F`,R`Réciproque.`],[R`\mathcal V=a+F=F`,R`Théorème~\ref{e:R195} : c'est un sous-espace ssi $0_E\in\mathcal V$.`]]},
R202:{q:R`Qu'est $\{(1+t,-4-2t,3t)\mid t\in\R\}$ ?`,h:R`Sépare les constantes et $t$.`,
 g:[[R`(1,-4,0)+t(1,-2,3)`,R`Point fixe plus multiple d'un vecteur.`],[R`\text{droite affine}`,R`Passe par $(1,-4,0)$, dirigée par $\operatorname{Vect}((1,-2,3))$.`]]},
R204:{q:R`Quelles intersections possibles d'une droite et d'un plan affines ?`,h:R`Imagine les trois positions.`,
 v:[[FG["ev-p25-2"](),R`Parallèle, contenue, ou sécante.`],[R`\varnothing`,R`Droite parallèle au plan et dehors.`],[R`\mathcal V\cap\mathcal W=\mathcal V`,R`Droite dans le plan.`],[R`\{a\}`,R`Droite qui perce le plan : direction $\{0\}$.`]]},
R205:{q:R`$\{1,i,1+i\}$ engendre-t-elle $\C$ sur $\R$ ?`,h:R`Elle contient une génératrice.`,t:R`Oui : elle contient $\{1,i\}$.`},
R211:{q:R`Quelles familles sont presque nulles : coefficients d'un polynôme ? $(1+(-1)^n)$ ?`,h:R`Regarde le support.`,t:R`Les coefficients d'un polynôme : oui. $(1+(-1)^n)$ : non, son support est $2\N$. Sur $\N$, presque nulle veut dire nulle à partir d'un rang.`},
R213:{q:R`De quelle famille un polynôme est-il combinaison ?`,h:R`Les monômes.`,t:R`De $(X^n)_{n\in\N}$.`},
R216:{q:R`Qu'engendre $(X^k)_{k\in\N}$ ?`,h:R`Tout polynôme est une somme finie.`,t:R`$\K[X]$.`},
R217:{q:R`Qu'engendrent les indicatrices $\mathbb 1_{\{a\}}$, $a\in\R$ ?`,h:R`Les combinaisons sont finies.`,t:R`Les fonctions nulles sauf en un nombre fini de points, pas $\R^\R$ tout entier.`},
R220:{q:R`$(X^k)_{k\in\N}$ est-elle libre ?`,h:R`Teste les familles finies.`,t:R`Oui : chaque $(X^0,\dots,X^n)$ est libre.`},
R221:{q:R`Les indicatrices de singletons sont-elles libres ?`,h:R`Évalue en $a_j$.`,
 g:[[R`\sum\lambda_i\mathbb 1_{\{a_i\}}=0`,R`Les $a_i$ sont distincts.`],[R`x=a_j:\ \lambda_j=0`,R`Seul le terme $j$ est non nul en $a_j$ : libre.`]]},
R224:{q:R`Base canonique de $\K[X]$ ?`,h:R`Les monômes.`,t:R`$(X^k)_{k\in\N}$ : les coordonnées d'un polynôme sont ses coefficients.`}
});

METHODES({
R209:{ex:["R221"],h:R`Des éléments deux à deux distincts.`,t:R`Libre : toute famille de $n$ éléments distincts de $A$ est libre. Liée : il suffit d'en exhiber une liée.`},
R219:{ex:["R220"],h:R`Les débuts suffisent.`,t:R`Pour $(x_i)_{i\in\N}$, montre que $(x_0,\dots,x_n)$ est libre pour tout $n$ (souvent par récurrence).`}
});
})();

// ---- Figures du cours ----
(()=>{
const S=(w,h,body,max)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${max||w}px">${body}</svg>`;
const T=(x,y,s,c)=>`<text x="${x}" y="${y}" font-size="22" fill="${c||"var(--ink)"}">${s}</text>`;
const L=(a,b,c,d,col,w,dash)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col||"var(--ink)"}" stroke-width="${w||2.5}"${dash?' stroke-dasharray="8 7"':""}/>`;
const F=(a,b,c,d,col,w)=>{const t=Math.atan2(d-b,c-a),p=k=>(c-14*Math.cos(t+k))+" "+(d-14*Math.sin(t+k));return L(a,b,c,d,col,w)+`<path d="M${c} ${d}L${p(.4)}L${p(-.4)}z" fill="${col||"var(--ink)"}"/>`};
const Po=(p,o,col)=>`<polygon points="${p}" fill="${col||"var(--red)"}" fill-opacity="${o}" stroke="${col||"var(--red)"}" stroke-width="2"/>`;
const dot=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="5" fill="${c||"var(--ink)"}"/>`;
const R="var(--red)",M="var(--mut)";

FG["ev-p24-1"]=()=>S(480,360,F(5,205,470,205,M,1.5)+F(238,360,238,48,M,1.5)+L(5,166,470,11)+L(5,282,470,127)+F(238,205,354,166)+dot(82,140)+dot(199,101)
 +T(50,128,"a")+T(173,83,"x")+T(285,145,"x − a")+T(440,45,"ℱ")+T(442,162,"F")+T(254,236,"O"),440);
})();
