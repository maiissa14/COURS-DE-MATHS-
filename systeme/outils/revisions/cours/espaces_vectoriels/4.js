// ---- Partie IV ----
(()=>{
const S=(w,h,body,max)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${max||w}px">${body}</svg>`;
const T=(x,y,s,c)=>`<text x="${x}" y="${y}" font-size="19" fill="${c||"var(--ink)"}">${s}</text>`;
const L=(a,b,c,d,col,w,dash)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col||"var(--ink)"}" stroke-width="${w||2}"${dash?' stroke-dasharray="4 6"':""}/>`;
const Po=(p,col,o)=>`<polygon points="${p}" fill="${col}" fill-opacity="${o||.3}" stroke="${col}" stroke-width="2"/>`;
const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="5" fill="var(--ink)"/>`;
FG["ev-dim-finie-appli-3-p29-1"]=()=>S(540,390,Po("179,123 437,187 355,378 6,296","var(--red)",.18)
 +L(265,253,265,12,"var(--mut)")+L(352,166,146,374,"var(--mut)")+L(92,209,462,300,"var(--mut)")
 +L(352,167,178,340,"var(--red)",4)+L(92,209,438,296,"var(--ink)",4)+dot(265,253)
 +T(240,243,"0")+T(274,24,"z")+T(118,362,"x")+T(484,290,"y")+T(362,193,"F","var(--red)")+T(104,237,"G")+T(450,162,"F + G"),460);
FG["ev-dim-finie-appli-3-p30-1"]=()=>S(500,470,Po("10,60 426,163 426,370 10,267","var(--red)",.3)+Po("322,8 322,215 93,443 93,236","var(--mut)",.5)
 +L(218,319,218,30,"var(--mut)")+L(218,319,80,460,"var(--mut)")+L(218,319,465,381,"var(--mut)")+dot(218,319)
 +T(210,346,"0")+T(228,50,"z")+T(48,450,"x")+T(480,366,"y")+T(450,202,"F","var(--red)")+T(345,47,"G"),400);
FG["ev-dim-finie-appli-3-p31-2"]=()=>S(340,330,L(11,234,310,234,"var(--mut)")+L(97,320,97,20,"var(--mut)")+L(11,234,288,234,"var(--red)",3)+L(97,320,97,43,"var(--ink)",3)+L(11,320,270,61,"var(--red)",3)+dot(97,234)
 +T(108,258,"0")+T(304,256,"x")+T(110,20,"y")+T(278,218,"F","var(--red)")+T(68,48,"G")+T(232,56,"G′","var(--red)"),320);
FG["ev-dim-finie-appli-3-p31-3"]=()=>S(540,340,Po("182,50 529,137 355,310 8,223","var(--red)",.3)+L(268,180,268,8,"var(--ink)",4)+L(268,188,268,288,"var(--ink)",4,1)+L(268,290,268,332,"var(--ink)",4)+dot(268,180)
 +T(244,168,"0")+T(280,30,"G")+T(415,80,"F","var(--red)"),440);
const P=pts=>plan(pts,{});

COURS({
R164:{h:R`Un vecteur de $F$ plus un vecteur de $G$.`,t:R`$F+G$ contient tous les vecteurs qu'on obtient en ajoutant un élément de $F$ et un élément de $G$.`,
 v:[[P([[2,0,"x_F"]]),R`$F$ : l'axe horizontal.`],
    [P([[2,0,"x_F"],[0,3,"x_G"]]),R`$G$ : l'axe vertical.`],
    [P([[2,0,"x_F"],[0,3,"x_G"],[2,3,"x_F+x_G"]]),R`On additionne un de chaque : ici tout le plan s'obtient.`],
    [R`F+G=\{x_F+x_G\}`,R`Définition. $F+G$ est différent de la réunion $F\cup G$, qui ne contient que les axes.`]]},
R164e:{t:R`$F+G$ est l'ensemble des combinaisons de vecteurs de $F$ et de $G$. Si $x\in F+G$, écris tout de suite $x=x_F+x_G$.`},
R165:{h:R`Quel est le plus petit sous-espace qui contient $F$ et $G$ ?`,t:R`$F+G$ est un sous-espace, le plus petit contenant $F$ et $G$.`,
 v:[[R`F\cup G`,R`La réunion de deux axes n'est pas un sous-espace.`],
    [R`F+G`,R`La somme, elle, en est un : c'est ce qu'il faut ajouter pour le devenir.`],
    [R`F\subset F+G,\ G\subset F+G`,R`Elle contient $F$ et $G$.`],
    [R`H\supset F,G\Rightarrow H\supset F+G`,R`Et tout sous-espace contenant $F$ et $G$ la contient.`]],
 p:R`Vérifie les conditions, puis les deux inclusions.`,
 g:[[R`0_E=0_E+0_E`,R`Donc $0_E\in F+G$.`],
    [R`x=x_F+x_G,\ \ y=y_F+y_G`,R`Deux éléments de $F+G$.`],
    [R`\lambda x+y=(\lambda x_F+y_F)+(\lambda x_G+y_G)`,R`On regroupe par sous-espace : le premier terme est dans $F$, le second dans $G$. Donc sous-espace.`],
    [R`x\in F\Rightarrow x=x+0_E\in F+G`,R`$F\subset F+G$, et de même pour $G$.`],
    [R`H\supset F,G\Rightarrow x_F+x_G\in H`,R`$x_F,x_G\in H$ et $H$ stable : $F+G\subset H$.`]]},
R166:{h:R`Fais comme si tu additionnais des ensembles de vecteurs.`,t:R`La somme est commutative ; ajouter $\{0_E\}$ ou $F$ lui-même ne change rien, ajouter $E$ donne $E$.`,
 v:[[R`F+G=G+F`,R`L'ordre ne compte pas.`],
    [R`F+\{0_E\}=F`,R`Ajouter zéro ne change rien.`],
    [R`F+F=F`,R`$F$ est stable par somme : rien de nouveau.`],
    [R`F+E=E`,R`$E$ absorbe tout.`]],
 p:R`Pour chaque égalité, prouve les deux inclusions.`,
 g:[[R`x_F+x_G=x_G+x_F`,R`Commutativité de $E$ : $F+G=G+F$.`],
    [R`F+\{0_E\}=\{x+0_E\mid x\in F\}=F`,R`Car $x+0_E=x$.`],
    [R`x=0_E+x,\ 0_E\in F`,R`Donc $E\subset F+E$, et l'autre inclusion est évidente : $F+E=E$.`],
    [R`x=x+0_E`,R`Donc $F\subset F+F$.`],
    [R`F+F\subset F`,R`Car $F$ est stable par somme : $F+F=F$.`]]},
R167:{h:R`Mets les deux familles bout à bout.`,t:R`Pour avoir une famille qui engendre $F+G$, colle une famille de $F$ et une de $G$.`,
 v:[[[R`F=\operatorname{Vect}(u)`,R`G=\operatorname{Vect}(v)`],R`Deux droites.`],
    [R`\lambda u+\mu v`,R`Un élément de la somme.`],
    [R`F+G=\operatorname{Vect}(u,v)`,R`C'est le Vect des deux réunis.`],
    [R`\operatorname{Vect}(x_1,\dots,x_n,y_1,\dots,y_p)`,R`Règle générale. La famille obtenue peut être liée.`]],
 p:R`Double inclusion.`,
 g:[[R`z\in F+G\Rightarrow z=x_F+x_G`,R`Première inclusion.`],
    [R`z=\sum\lambda_ix_i+\sum\mu_jy_j`,R`On décompose dans $F$ et $G$ : $z$ est dans le Vect.`],
    [R`z\in\operatorname{Vect}(x_i,y_j)\Rightarrow z=\sum\lambda_ix_i+\sum\mu_jy_j`,R`Autre inclusion.`],
    [R`\sum\lambda_ix_i\in F,\ \sum\mu_jy_j\in G`,R`Donc $z\in F+G$.`]]},
R171:{h:R`Combien d'écritures $x_F+x_G$ ?`,t:R`La somme est directe quand chaque vecteur de $F+G$ s'écrit d'une seule façon.`,
 v:[[[R`F:\ \text{axe }x`,R`G:\ \text{axe }y`],R`Deux droites différentes.`],
    [R`(2,3)=(2,0)+(0,3)`,R`Une seule façon : somme directe.`],
    [[R`F:\ x=0`,R`G:\ y=0`],R`Deux plans de $\R^3$.`],
    [R`(1,2,3)=(0,2,3)+(1,0,0)=(0,2,0)+(1,0,3)`,R`Deux écritures : somme non directe. On note $F\oplus G$ seulement quand elle l'est.`]]},
R172e:{t:R`La somme est directe exactement quand $(x_F,x_G)\mapsto x_F+x_G$ est injective sur $F\times G$.`},
R173:{h:R`Regarde l'écriture de $0_E$.`,t:R`Somme directe, c'est : $0$ a la seule écriture $0+0$, ou $F\cap G=\{0_E\}$.`,
 v:[[[R`(i)`,R`x=x_F+x_G`],R`Écriture unique.`],
    [R`(ii)\ x_F+x_G=0\Rightarrow x_F=x_G=0`,R`Il suffit de tester le vecteur nul.`],
    [R`(iii)\ F\cap G=\{0\}`,R`Ou d'intersecter les deux.`],
    [R`F\cap G=\{0\}`,R`En pratique, c'est le test le plus rapide. Piège : $F\cap G$ n'est jamais vide, $0$ y est toujours.`]],
 p:R`Prouve (i)⇒(ii)⇒(iii)⇒(i).`,
 g:[[R`x_F+x_G=0_E=0_E+0_E`,R`(i)⇒(ii) : deux écritures de $0_E$, donc égales.`],
    [R`x\in F\cap G\Rightarrow x+(-x)=0_E`,R`(ii)⇒(iii) : $x\in F$, $-x\in G$.`],
    [R`x=0_E`,R`Par (ii). Donc $F\cap G=\{0_E\}$.`],
    [R`x_F+x_G=y_F+y_G`,R`(iii)⇒(i) : deux écritures du même vecteur.`],
    [R`x_F-y_F=y_G-x_G`,R`Le membre de gauche est dans $F$, celui de droite dans $G$.`],
    [R`x_F-y_F\in F\cap G=\{0_E\}`,R`Donc $x_F=y_F$ et $x_G=y_G$.`]]},
R176:{h:R`Deux conditions : tout obtenir, sans doublon.`,t:R`$F$ et $G$ sont supplémentaires quand tout vecteur de $E$ s'écrit d'une seule façon $x_F+x_G$.`,
 v:[[[R`F:\ \text{axe }x`,R`G:\ \text{axe }y`],R`Dans le plan.`],
    [R`F+G=\R^2`,R`Condition 1 : tout s'obtient.`],
    [R`F\cap G=\{0\}`,R`Condition 2 : pas de doublon.`],
    [R`E=F\oplus G`,R`Les deux ensemble. Une seule ne suffit pas.`]]},
R177:{h:R`Un supplémentaire « de » $F$.`,t:R`Si $E=F\oplus G$, on dit que $G$ est un supplémentaire de $F$.`,
 v:[[P([[3,0,"F"]]),R`$F$ : l'axe horizontal.`],
    [P([[3,0,"F"],[0,3,"G"]]),R`L'axe vertical est un supplémentaire.`],
    [P([[3,0,"F"],[2,2,"G'"]]),R`La droite $x=y$ aussi : il y en a plusieurs.`]]},
R177e:{t:R`L'existence d'un supplémentaire sera prouvée en dimension finie.`},
R178:{h:R`Reviens aux définitions de somme et de somme directe.`,t:R`Être supplémentaires : écriture unique, ou somme directe égale à $E$, ou $E=F+G$ avec $F\cap G=\{0\}$.`,
 v:[[R`x=x_F+x_G\ \text{unique}`,R`Première façon de le dire.`],
    [R`F\oplus G=E`,R`Deuxième.`],
    [[R`F+G=E`,R`F\cap G=\{0\}`],R`Troisième : la plus pratique pour démontrer.`]],
 p:R`Sépare existence et unicité.`,
 g:[[R`\text{existence}\iff F+G=E`,R`Car $F+G\subset E$ est toujours vrai.`],
    [R`\text{unicité}\iff\text{somme directe}`,R`C'est la définition : (i)⇔(ii).`],
    [R`\text{somme directe}\iff F\cap G=\{0_E\}`,R`Théorème~\ref{e:R173} : (ii)⇔(iii).`]]},
R180e:{t:R`Ne confonds pas supplémentaire et complémentaire : le complémentaire d'un sous-espace ne contient pas $0_E$, ce n'est pas un sous-espace.`},
R181e:{t:R`Un supplémentaire n'est pas unique : dis « un » supplémentaire, jamais « le ».`}
});

EXEMPLES({
R168:{q:R`Montre que $\{x+y+z=0\}+\{x=y=z\}=\R^3$.`,h:R`Analyse : additionne les trois coordonnées.`,
 g:[[R`u=u_F+u_G,\ u_G=(s,s,s)`,R`Analyse : on suppose.`],[R`x+y+z=3s`,R`Les coordonnées de $u_F$ se somment à $0$.`],[R`s=\tfrac13(x+y+z),\ u_F=(x-s,y-s,z-s)`,R`Voilà les candidats.`],[R`u_F\in F,\ u_G\in G,\ u=u_F+u_G`,R`Synthèse : tout est vrai, donc $F+G=\R^3$.`]]},
R169:{q:R`$F$ axe des $x$, $G$ axe des $y$ dans $\R^3$ : que vaut $F+G$ ?`,h:R`Écris un élément de chaque.`,
 v:[[FG["ev-dim-finie-appli-3-p29-1"](),R`Les deux axes engendrent le plan horizontal.`],[R`(x,0,0)+(0,y,0)=(x,y,0)`,R`La somme.`],[R`F+G=\{z=0\}`,R`Et l'écriture est unique ici.`]]},
R170:{q:R`Les plans $x=0$ et $y=0$ : $F+G$ ? L'écriture est-elle unique ?`,h:R`Sépare $x$ du reste.`,
 v:[[FG["ev-dim-finie-appli-3-p30-1"](),R`Deux plans qui se coupent selon l'axe $z$.`],[R`(x,y,z)=(0,y,z)+(x,0,0)`,R`Tout s'obtient : $F+G=\R^3$.`],[R`(1,2,3)=(0,2,0)+(1,0,3)`,R`Une autre écriture : non unique.`]]},
R175:{q:R`Fonctions constantes et fonctions nulles en $1$ : somme directe ?`,h:R`Cherche l'intersection.`,t:R`Oui : une fonction constante et nulle en $1$ est nulle. Même chose avec « nulles en $0$ ».`},
R183:{q:R`Trouve deux supplémentaires de l'axe des $x$ dans $\K^2$.`,h:R`L'axe des $y$ et la droite $x=y$.`,
 v:[[FG["ev-dim-finie-appli-3-p31-2"](),R`$F$, $G$ et $G'$.`],[R`(x,y)=(x,0)+(0,y)`,R`Avec $G$ : écriture unique.`],[R`F\cap G'=\{0\}`,R`Avec $G'$ : $y=0$ et $x=y$ donnent $(0,0)$.`],[R`(x,y)=(x-y,0)+(y,y)`,R`Et la somme donne tout : $G'$ convient aussi.`]]},
R184:{q:R`Deux droites distinctes passant par $0$ sont-elles supplémentaires dans $\R^2$ ?`,h:R`$ad-bc\neq0$.`,
 g:[[R`u=(a,b),\ v=(c,d)\ \text{non colinéaires}`,R`Les droites sont distinctes.`],[R`ad-bc\neq0`,R`Sinon $v$ serait un multiple de $u$.`],[R`w=\lambda u=\mu v\Rightarrow\lambda=0`,R`Sinon $u$ multiple de $v$ : intersection $\{0\}$.`],[R`\lambda=\tfrac{dx-cy}{ad-bc},\ \mu=\tfrac{ay-bx}{ad-bc}`,R`Vérification : $\lambda u+\mu v=(x,y)$, donc $F+G=\R^2$.`]]},
R185:{q:R`$\{x+y+z=0\}$ et $\{x=y=z\}$ sont-ils supplémentaires ?`,h:R`La somme est déjà connue.`,
 g:[[R`u=(x,x,x)\in F`,R`$u$ dans l'intersection.`],[R`3x=0\Rightarrow u=0`,R`Somme directe.`],[R`F+G=\R^3`,R`Vu à l'exemple précédent : supplémentaires.`]]},
R187:{q:R`$\{x-y-z=0\}$ et $\{y=z=0\}$ sont-ils supplémentaires ?`,h:R`Intersection puis somme.`,
 v:[[FG["ev-dim-finie-appli-3-p31-3"](),R`Un plan et une droite qui le perce en $0$.`],[R`y=z=0,\ x-y-z=0\Rightarrow u=0`,R`Intersection nulle.`],[R`(x,y,z)=(y+z,y,z)+(x-y-z,0,0)`,R`Somme totale : oui, $F\oplus G=\R^3$.`]]},
R188:{q:R`Montre que fonctions paires et impaires sont supplémentaires dans $\R^\R$.`,h:R`Analyse : calcule $f(x)$ et $f(-x)$.`,
 g:[[R`\mathcal P,\mathcal I\ \text{sous-espaces}`,R`Ils contiennent $0$ et sont stables par $\lambda f+g$.`],[R`f(x)=-f(x)\Rightarrow f=0`,R`Paire et impaire à la fois : intersection nulle.`],[R`f(x)=g(x)+h(x),\ f(-x)=g(x)-h(x)`,R`Analyse.`],[R`g(x)=\tfrac{f(x)+f(-x)}2,\ h(x)=\tfrac{f(x)-f(-x)}2`,R`Somme puis différence.`],[R`g\ \text{paire},\ h\ \text{impaire},\ f=g+h`,R`Synthèse : $\mathcal P\oplus\mathcal I=\R^\R$.`]]},
R189:{q:R`Décompose $\exp$ en paire + impaire.`,h:R`Utilise la formule précédente.`,t:R`$\exp=\mathrm{ch}+\mathrm{sh}$.`},
R190:{q:R`$\mathcal S_n$ et $\mathcal A_n$ sont-ils supplémentaires ?`,h:R`Pense à $\tfrac{M\pm M^{\mathsf T}}2$.`,
 g:[[R`M^{\mathsf T}=M=-M^{\mathsf T}\Rightarrow M=0`,R`Intersection nulle.`],[R`S=\tfrac{M+M^{\mathsf T}}2,\ A=\tfrac{M-M^{\mathsf T}}2`,R`Les deux morceaux.`],[R`S^{\mathsf T}=S,\ A^{\mathsf T}=-A,\ S+A=M`,R`Somme totale et unique.`]]},
R191:{q:R`Dans $\K[X]$, multiples de $P$ et polynômes de degré $<\deg P$ : supplémentaires ?`,h:R`Division euclidienne.`,t:R`Oui : tout $A$ s'écrit de façon unique $A=PQ+R$ avec $\deg R<\deg P$.`}
});

METHODES({
R174:{ex:["R175","R185"],h:R`Regarde l'intersection.`,t:R`Montre seulement $F\cap G\subset\{0_E\}$ : prends $x$ dans les deux et prouve $x=0_E$.`},
R182:{ex:["R187","R188"],h:R`Deux voies.`,t:R`Soit $F\cap G=\{0\}$ puis $F+G=E$ en devinant $x_F,x_G$, soit par analyse-synthèse : l'analyse donne l'unicité, la synthèse l'existence.`}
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

FG["ev-dim-finie-appli-3-p28-2"]=()=>S(400,355,`<polygon points="138,66 398,66 268,326 8,326" fill="var(--red)" fill-opacity=".2"/>`+L(35,240,330,240,R,3.5)+L(233,50,90,338,R,3.5)+T(225,35,"G",R)+T(340,248,"F",R)+T(262,142,"F + G"),340);
FG["ev-appli-2-p2-1"]=()=>S(450,355,Po("122,190 436,190 320,297 8,297",0,M)+F(258,243,118,243,"var(--ink)",3)+F(258,243,204,58,"var(--ink)",3)+F(258,243,343,57,"var(--ink)",3)
 +L(118,243,204,58,M,1.5,1)+L(204,58,343,57,M,1.5,1)+L(343,57,364,12,M)+L(258,243,234,295,M,1.5,1)+L(234,295,206,355,M)
 +T(370,55,"G")+T(240,105,"x")+T(318,148,"x<tspan dy=\"6\" font-size=\"15\">G</tspan>")+T(168,268,"x<tspan dy=\"6\" font-size=\"15\">F</tspan>")+T(300,278,"F"),400);
})();
