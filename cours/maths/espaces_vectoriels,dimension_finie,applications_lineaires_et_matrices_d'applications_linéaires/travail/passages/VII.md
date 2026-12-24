# Partie VII : lignes du tableau

| R710 | Translation de vecteur a | définition | L2:p23 | VII.A.1 | garder L2 |
| R711 | Composée et réciproque de translations | propriété | L2:p23 | VII.A.1 | garder L2 |
| R712 | Preuve sur la composée et la réciproque des translations | preuve | L2:p23 | VII.A.1 | garder L2 |
| R713 | Sous-espace affine, direction, point de passage | définition | L2:p24 | VII.A.2 | garder L2 |
| R714 | Droite affine | définition | L2:p24 | VII.A.2 | garder L2 |
| R715 | Notation a + F et appartenance x - a dans F | remarque | L2:p24 | VII.A.2 | garder L2 |
| R716 | a + F est un sous-espace vectoriel si et seulement si a appartient à F | lemme | L2:p24 | VII.A.2 | garder L2 |
| R717 | Preuve du premier lemme | preuve | L2:p29 | VII.A.2 | garder L2 |
| R718 | Égalité a + F = a' + F' | lemme | L2:p24 | VII.A.2 | garder L2 |
| R719 | Preuve du second lemme | preuve | L2:p29 | VII.A.2 | garder L2 |
| R720 | Figure : droite affine parallèle à sa direction | figure | L2:p24 | VII.A.2 | garder L2 |
| R721 | Un sous-espace affine est non vide ; cas d'un singleton | remarque | L2:p24 | VII.A.2 | garder L2 |
| R722 | Un sous-espace affine peut s'écrire à partir de n'importe lequel de ses points | propriété | L2:p24 | VII.A.2 | garder L2 |
| R723 | Preuve du changement de point de passage | preuve | L2:p24 | VII.A.2 | garder L2 |
| R724 | Exemple : sous-espaces vectoriels vus comme sous-espaces affines contenant 0 | exemple | L2:p24 | VII.A.2 | garder L2 |
| R725 | Exemple : droite affine de R^3 donnée par un paramétrage | exemple | L2:p24 | VII.A.2 | garder L2 |
| R726 | Intersection de deux sous-espaces affines | propriété | L2:p25 | VII.A.3 | garder L2 |
| R727 | Preuve sur l'intersection de deux sous-espaces affines | preuve | L2:p29 | VII.A.3 | garder L2 |
| R728 | Interprétation dans R^3 : droite et plan, trois cas | remarque | L2:p25 | VII.A.3 | garder L2 |
| R729 | Figures : droite parallèle, contenue, sécante à un plan | figure | L2:p25 | VII.A.3 | garder L2 |
| R730 | Hyperplan affine | définition | L10:p18 | VII.A.4 | garder L10 |
| R731 | Exemple : x + y + z = 1 est un hyperplan affine de R^3 | exemple | L10:p18 | VII.A.4 | garder L10 |
| R732 | Équation linéaire f(x) = y0 ; système d'équations linéaires | définition | L6:p4,L9:p18 | VII.B.1 | mixte |
| R733 | Exemples : droites du plan, plans et droites de l'espace comme équations linéaires | exemple | L6:p4 | VII.B.1 | garder L6 |
| R734 | Exemples : équations différentielles linéaires d'ordre 1 et 2 | exemple | L6:p4,L9:p18,L10:p19 | VII.B.1 | mixte |
| R735 | Méthode : résoudre une équation linéaire | méthode | L6:p11 | VII.B.2 | garder L6 |
| R736 | Exemple : résolution de P(X + 1) = X P'(X) + 1 dans R[X] | exemple | L6:p12 | VII.B.2 | garder L6 |
| R737 | Structure de l'ensemble des solutions de u(x) = b : vide ou x0 + Ker u | propriété | L9:p18,L10:p18,L11:p7 | VII.B.2 | mixte |
| R738 | Preuve de la structure des solutions | preuve | L9:p18,L10:p18,24,L11:p7 | VII.B.2 | mixte |
| R739 | Solution particulière et solution générale de l'équation homogène associée | remarque | L9:p18,L10:p18-19,L11:p7 | VII.B.2 | mixte |
| R740 | Exemple : solutions d'un système linéaire compatible, X0 + Ker de X -> AX | exemple | L9:p19,L10:p19 | VII.B.2 | mixte |
| R741 | Exemple : suites arithmético-géométriques | exemple | L9:p19 | VII.B.2 | garder L9 |
| R742 | Exemple : suite u_{n+2} = u_{n+1} + 2u_n - 4 | exemple | L11:p7 | VII.B.2 | garder L11 |

# Passages sources

## L10 p. 18
**Ex. 34.** Dans $\mathbb{R}^3$, considérons à nouveau l'hyperplan $H=\big\{(x,y,z)\in\mathbb{R}^3\,:\,x+y+z=0\big\}$. On a alors $H\oplus\mathrm{Vect}\big((1,0,0)\big)=\mathbb{R}^3$ puisque $(1,0,0)$ n'appartient pas à $H$.

**Ex. 35.** L'ensemble $\mathbb{R}$ est un hyperplan du $\mathbb{R}$-espace vectoriel $\mathbb{C}$ ; pour tout complexe non réel $\omega$, on a donc $\mathbb{R}\oplus\omega\mathbb{R}=\mathbb{C}$.

**Ex. 36.** Soit $\alpha\in\mathbb{K}$. Dans $\mathbb{K}[X]$, l'hyperplan $H=\{P\in\mathbb{K}[X]\,:\,P(\alpha)=0\}$ a pour supplémentaire $\mathrm{Vect}(1)$ et, plus généralement, tout sous-espace vectoriel de la forme $\mathrm{Vect}(A)$ où $A$ est un polynôme dont $\alpha$ n'est pas racine.

**Proposition 27**
Soit $\varphi$ et $\psi$ deux formes linéaires non nulles.
Si $\mathrm{Ker}\,\varphi=\mathrm{Ker}\,\psi$, alors il existe $\lambda\in\mathbb{K}^*$ tel que $\psi=\lambda\,\varphi$. (Démonstration page 894)
**Principe de démonstration.** Fixer $x_0$ tel que $\varphi(x_0)\neq0$, puis poser $D=\mathrm{Vect}(x_0)$ et $\lambda=\dfrac{\psi(x_0)}{\varphi(x_0)}$. Montrer alors que $\psi$ et $\lambda\varphi$ coïncident sur les deux sous-espaces vectoriels supplémentaires $\mathrm{Ker}\,\varphi$ et $D$.

**Conséquence** Si $H$ est un hyperplan de $E$, alors les formes linéaires (non nulles) dont $H$ est le noyau sont toutes colinéaires.

3 Hyperplans affines

**Définition 11**
Un sous-espace affine de direction $F$ est appelé **hyperplan affine** si sa direction $F$ est un hyperplan vectoriel. [Renvoi en marge : Exo 23.8]

**Ex. 37.** Dans $\mathbb{R}^3$, considérons l'ensemble $\mathcal{H}=\big\{(x,y,z)\in\mathbb{R}^3\,:\,x+y+z=1\big\}$. C'est un sous-espace affine de $\mathbb{R}^3$ dirigé par l'hyperplan vectoriel :
$$H=\big\{(x,y,z)\in\mathbb{R}^3\,:\,x+y+z=0\big\}$$
et passant par le point $(1,0,0)$. L'ensemble $\mathcal{H}$ est donc un hyperplan affine de $\mathbb{R}^3$.

VI Équations linéaires

**Proposition 28**
Soit $u\in\mathcal{L}(E,F)$ et $b\in F$. Si l'ensemble $\mathcal{F}_b$ des solutions de l'équation $u(x)=b$ est non vide, alors c'est un sous-espace affine de $E$ de direction $\mathrm{Ker}\,u$. (Démonstration page 894)
**Principe de démonstration.** Lorsque $\mathcal{F}_b$ est non vide, on considère un élément $a$ de $\mathcal{F}$ et l'on montre que $\mathcal{F}_b=a+\mathrm{Ker}\,u$.

On a déjà rencontré le résultat précédent dans divers contextes ; il était alors énoncé sous la forme : « pour obtenir toutes les solutions de l'équation linéaire $u(x)=b$, il suffit d'en connaître une (alors appelée *solution particulière*) et de lui ajouter

## L10 p. 19
toutes les solutions (ou encore la *solution générale*) de l'**équation homogène associée**, $u(x)=0$ ». Les exemples suivants donnent une reformulation de tels résultats en termes de sous-espaces affines.

**Ex. 38.** Soit deux fonctions $a$ et $b$ continues sur un intervalle d'intérieur non vide $I$ de $\mathbb{R}$, ainsi que l'équation différentielle linéaire du premier ordre :
$$y'+a(x)y=b(x).\qquad(*)$$
On sait, d'après le chapitre 8, que l'équation $(*)$ possède (au moins) une solution $f_0$, et que $f_0$ est de classe $\mathcal{C}^1$ puisque $f_0'=b-af_0$ est continue, par continuité de $a$ et $b$.
En utilisant l'application linéaire :
$$u:\ \mathcal{C}^1(I,\mathbb{R})\longrightarrow\mathcal{C}^0(I,\mathbb{R}),\quad f\longmapsto\Big(x\mapsto f'(x)+a(x)f(x)\Big),$$
le théorème précédent nous dit que l'ensemble des fonctions solutions est un sous-espace affine de l'espace vectoriel des fonctions de classe $\mathcal{C}^1$, passant par $f_0$ et de direction $\mathrm{Ker}\,u=S_0$, ensemble des solutions de l'équation homogène associée.
Comme le sous-espace vectoriel des solutions de l'équation homogène est engendré par une solution non nulle, l'ensemble des solutions de $(*)$ est une droite affine.

**Ex. 39.** On dispose d'un résultat analogue pour les solutions d'une équation différentielle linéaire du second ordre à coefficients constants, sauf que le sous-espace vectoriel des solutions de l'équation homogène est, cette fois, engendré par un ensemble de deux fonctions.

**Ex. 40.** Soit un système linéaire tel que ceux rencontrés au chapitre 19 :
$$(\mathcal{S}):\begin{cases}a_{1,1}x_1+\cdots+a_{1,j}x_j+\cdots+a_{1,p}x_p=b_1\\ \qquad\vdots\\ a_{i,1}x_1+\cdots+a_{i,j}x_j+\cdots+a_{i,p}x_p=b_i\\ \qquad\vdots\\ a_{n,1}x_1+\cdots+a_{n,j}x_j+\cdots+a_{n,p}x_p=b_n\end{cases}$$
où $n\in\mathbb{N}^*$, $p\in\mathbb{N}^*$, $(a_{i,j})_{\substack{1\leqslant i\leqslant n\\1\leqslant j\leqslant p}}$ est une famille d'éléments de $\mathbb{K}$ indexée par $[\![1,n]\!]\times[\![1,p]\!]$ et $(b_1,\dots,b_n)\in\mathbb{K}^n$.
En utilisant l'application linéaire :
$$\mathbb{K}^p\longrightarrow\mathbb{K}^n,\quad\begin{pmatrix}x_1\\\vdots\\x_p\end{pmatrix}\longmapsto\begin{pmatrix}a_{1,1}x_1+\cdots+a_{1,p}x_p\\\vdots\\a_{n,1}x_1+\cdots+a_{n,p}x_p\end{pmatrix}$$
le théorème précédent nous dit que, si le système est compatible, alors l'ensemble de ses solutions est un sous-espace affine de $\mathbb{K}^p$ passant par une solution particulière et dirigé par l'ensemble des solutions du système homogène associé.

## L10 p. 24
- Pour $x\in E_1$, la décomposition $x=x+0$, avec $0\in E_2$, montre que $u(x)=v(x)$. Par suite, on a $u_{|E_1}=v$. On montre de même $u_{|E_2}=w$.

Ainsi, l'application $u$ répond bien au problème, ce qui prouve l'existence.

**Proposition 25**
- Supposons que $H$ soit un hyperplan de $E$. Soit $\varphi$ une forme linéaire non nulle telle que $H=\mathrm{Ker}\,\varphi$. Comme $\varphi$ n'est pas l'application nulle, on peut trouver un vecteur $a$ de $E$ tel que $\varphi(a)\neq0$. Posons $D=\mathrm{Vect}(a)$. Le sous-espace vectoriel $D$ est bien une droite vectorielle puisque $a\neq0$ (car $\varphi(a)\neq0$). Montrons que $E=H\oplus D$.
  * Montrons $H\cap D=\{0\}$ ou, en fait, $H\cap D\subset\{0\}$. Soit donc $x\in H\cap D$.
    - Étant donné que $x\in H$, on a $\varphi(x)=0$.
    - Vu que $x\in\mathrm{Vect}(a)$, il existe $\lambda\in\mathbb{K}$ tel que $x=\lambda a$ et alors $\varphi(x)=\lambda\varphi(a)$.

    Comme $\varphi(a)\neq0$, l'égalité $\varphi(x)=0$ entraîne $\lambda=0$ et donc $x=0$.
  * Montrons $E=H+D$ ou, en fait, $E\subset H+D$. Soit donc $x\in E$. Posons $\lambda=\frac{\varphi(x)}{\varphi(a)}$ et $h=x-\lambda a$. On a alors $x=h+\lambda a$, et la linéarité de $\varphi$ donne $\varphi(h)=0$, ce qui termine la démonstration.
- Réciproquement, supposons qu'il existe une droite vectorielle $D$ telle que $E=H\oplus D$. Puisque $D$ est une droite vectorielle, il existe $a\in E\setminus\{0\}$ tel que $D=\mathrm{Vect}(a)$.
  * Soit $v$ l'application nulle de $H$ dans $\mathbb{K}$,
  * Soit $w$ l'application linéaire de $D$ dans $\mathbb{K}$ telle que $w(a)=1$ ; cette application est bien définie puisque la famille $(a)$ est une base du sous-espace vectoriel $D$.

  Comme $D$ et $H$ sont supplémentaires, il existe une unique application $\varphi\in\mathcal{L}(E,\mathbb{K})$ telle que :
$$\varphi_{|H}=v\qquad\text{et}\qquad\varphi_{|D}=w.$$
  * Par construction, on a $H\subset\mathrm{Ker}\,\varphi$.
  * Réciproquement, soit $x\in\mathrm{Ker}\,\varphi$. Comme $E=H\oplus\mathrm{Vect}(a)$, il existe $h\in H$ et $\lambda\in\mathbb{K}$ tels que $x=h+\lambda a$. On a alors :
$$0=\varphi(x)=\varphi(h)+\lambda\varphi(a)=\lambda.$$
Ainsi $x=h$ donc $x\in H$, ce qui prouve l'inclusion réciproque.

**Proposition 27** Comme $\varphi\neq0$, le sous-espace vectoriel $H=\mathrm{Ker}\,\varphi$ est un hyperplan et, si l'on prend $x_0\in E\setminus H$, alors $D=\mathrm{Vect}(x_0)$ est un supplémentaire de $H$. Puisque $x_0\notin\mathrm{Ker}\,\varphi$ et $\mathrm{Ker}\,\varphi=\mathrm{Ker}\,\psi$, on a aussi $\psi(x_0)\neq0$. Posons alors $\lambda=\frac{\psi(x_0)}{\varphi(x_0)}\neq0$. Par suite, les applications linéaires $\psi$ et $\lambda\varphi$ :
- coïncident sur $H$, puisque leurs restrictions à $H$ sont nulles ;
- coïncident sur $D$, par définition de $\lambda$ ; en effet, pour tout $x\in D$, il existe $\mu\in\mathbb{K}$ tel que $x=\mu x_0$ et l'on a :
$$\lambda\varphi(x)=\lambda\varphi(\mu x_0)=\mu\lambda\varphi(x_0)=\mu\psi(x_0)=\psi(\mu x_0)=\psi(x).$$

Par conséquent, les applications linéaires $\psi$ et $\lambda\varphi$, qui coïncident sur deux sous-espaces vectoriels supplémentaires de $E$, sont égales.

**Proposition 28** Supposons l'ensemble $\mathcal{F}_b$ non vide ; soit alors $a$ une solution de l'équation $u(x)=b$. Pour $x\in E$, on a, par linéarité de $u$ :
$$x\in\mathcal{F}_b\iff u(x)=b\iff u(x)=u(a)\iff u(x-a)=0\iff x-a\in\mathrm{Ker}\,u.$$
On a donc $\mathcal{F}_b=a+\mathrm{Ker}\,u$.

## L11 p. 7
- Ensuite : $\mathrm{Ker}\,S_{|\mathcal C(\mathbb R,\mathbb R)}=\{f\in\mathcal C(\mathbb R,\mathbb R)\mid S(f)=0_{\mathbb R^{\mathbb R}}\}=\mathcal C(\mathbb R,\mathbb R)\cap\mathrm{Ker}\,S$. Or dans $\mathrm{Ker}\,S$, seule la fonction nulle est continue, donc $\mathrm{Ker}\,S_{|\mathcal C(\mathbb R,\mathbb R)}=\{0_{\mathbb R^{\mathbb R}}\}$, ce qui montre bien que $S_{|\mathcal C(\mathbb R,\mathbb R)}$ est injective.

Que faut-il en retenir ? Soient $E$ et $F$ deux $\mathbb K$-espaces vectoriels, $f\in\mathcal L(E,F)$ et $A$ un sous-espace vectoriel de $E$.
$\mathrm{Ker}\,f_{|A}=A\cap\mathrm{Ker}\,f$, mais par contre attention : $\mathrm{Im}\,f_{|A}=f(A)\neq A\cap\mathrm{Im}\,f$,
ne serait-ce que parce que $\mathrm{Im}\,f\subset F$ alors que $A\subset E$.

**Théorème (Solutions d'une équation linéaire)** Soient $E$ et $F$ deux $\mathbb K$-espaces vectoriels, $f\in\mathcal L(E,F)$ et $y_0\in F$.
— Si $y_0\notin\mathrm{Im}\,f$, l'équation $f(x)=y_0$ d'inconnue $x\in E$ n'a pas de solution.
— Si $y_0\in\mathrm{Im}\,f$, alors en notant $x_0$ un antécédent de $y_0$ par $f$ : $\{x\in E\mid f(x)=y_0\}=x_0+\mathrm{Ker}\,f$. En particulier, l'ensemble des solutions de l'équation $f(x)=y_0$ d'inconnue $x\in E$ est un sous-espace affine de $E$ de direction $\mathrm{Ker}\,f$.

En résumé : Solution générale de l'équation complète = Solution particulière + Solution générale de l'équation homogène.

**Démonstration** Dans le cas où $y_0\in\mathrm{Im}\,f$, $y_0=f(x_0)$ pour un certain $x_0\in E$, donc pour tout $x\in E$ :
$$y_0=f(x)\iff f(x_0)=f(x)\iff f(x-x_0)=0_F\iff x-x_0\in\mathrm{Ker}\,f\iff x\in x_0+\mathrm{Ker}\,f.$$ ∎

**Exemple** On note $(u_n)_{n\in\mathbb N}$ la suite définie par $u_0=1$, $u_1=0$ et $u_{n+2}=u_{n+1}+2u_n-4$ pour tout $n\in\mathbb N$.
Pour tout $n\in\mathbb N$ : $u_n=2-2^n$.

**Démonstration** L'application $(x_n)_{n\in\mathbb N}\overset{T}{\longmapsto}(x_{n+2}-x_{n+1}-2x_n)_{n\in\mathbb N}$ est linéaire de $\mathbb R^{\mathbb N}$ dans $\mathbb R^{\mathbb N}$, donc $(u_n)_{n\in\mathbb N}$ est solution de l'équation linéaire $T\big((x_n)_{n\in\mathbb N}\big)=(-4)_{n\in\mathbb N}$ d'inconnue $(x_n)_{n\in\mathbb N}\in\mathbb R^{\mathbb N}$. Or les solutions de l'équation homogène associée sont les suites récurrentes linéaires de polynôme caractéristique $X^2-X-2=(X+1)(X-2)$, i.e. les suites $\big(2^n\lambda+(-1)^n\mu\big)_{n\in\mathbb N}$, $\lambda$ et $\mu$ décrivant $\mathbb R$, mais d'autre part, il est facile de vérifier que la suite constante $(2)_{n\in\mathbb N}$ est solution de l'équation complète. La suite $(u_n)_{n\in\mathbb N}$ étudiée est ainsi de la forme $\big(2^n\lambda+(-1)^n\mu+2\big)_{n\in\mathbb N}$ pour certains $\lambda,\mu\in\mathbb R$. Les égalités $u_0=1$ et $u_1=0$ montrent enfin que $\lambda=-1$ et $\mu=0$.

**Définition-théorème (Noyau d'une matrice)** Soit $A\in\mathcal M_{n,p}(\mathbb K)$. On appelle *noyau de $A$* et on note $\mathrm{Ker}\,A$ le noyau de son application linéaire canoniquement associée $X\longmapsto AX$ de $\mathbb K^p$ dans $\mathbb K^n$.
Les lignes de $A$ décrivent les équations du système linéaire homogène dont $\mathrm{Ker}\,A$ est l'ensemble des solutions.

Calculer $\mathrm{Ker}\,A$ revient à résoudre un système linéaire et cela se fait naturellement par des opérations élémentaires sur les équations. Matriciellement, il est cela dit équivalent d'effectuer les mêmes opérations sur les lignes de $A$ et on peut préférer procéder ainsi à condition de bien comprendre ce que les calculs désincarnés cachent.

**Exemple**
$$\mathrm{Ker}\begin{pmatrix}1&2&1&0\\1&-1&0&1\\2&1&1&1\end{pmatrix}=\mathrm{Ker}\begin{pmatrix}1&2&1&0\\1&2&1&0\\2&1&1&1\end{pmatrix}{\scriptstyle L_2\leftarrow L_3-L_2}=\mathrm{Ker}\begin{pmatrix}1&2&1&0\\2&1&1&1\end{pmatrix}=\mathrm{Ker}\begin{pmatrix}1&2&1&0\\1&-1&0&1\end{pmatrix}{\scriptstyle L_2\leftarrow L_2-L_1}$$
$$=\{(x,y,z,t)\in\mathbb R^4\mid z=-x-2y\text{ et }t=-x+y\}=\{(x,y,-x-2y,-x+y)\mid x,y\in\mathbb R\}=\mathrm{Vect}\big((1,0,-1,-1),(0,1,-2,1)\big).$$

Observons pour finir que le noyau d'une matrice se lit parfois bien sur ses coefficients. Notons $A$ la matrice $\begin{pmatrix}1&2&3&-6\\0&1&1&-2\\1&1&2&-4\end{pmatrix}$ et $C_1,C_2,C_3,C_4$ ses colonnes.
— Tout d'abord, $C_3=C_1+C_2$ donc $C_1+C_2-C_3=0$, donc $(1,1,-1,0)\in\mathrm{Ker}\,A$ car $A\begin{pmatrix}1\\1\\-1\\0\end{pmatrix}=\begin{pmatrix}0\\0\\0\end{pmatrix}$.
— De même, $C_1+C_2+C_3+C_4=0$ donc $(1,1,1,1)\in\mathrm{Ker}\,A$.

### 1.5 CARACTÉRISATION D'UNE APPLICATION LINÉAIRE SUR UNE BASE OU UNE SOMME DIRECTE

Pour connaître une application en général, on n'a pas tellement d'autre choix que de connaître l'ensemble de ses valeurs point par point. Pour une application linéaire en revanche, ce lot considérable d'informations peut être réduit à un nombre

## L2 p. 23
- *Caractère générateur.* Soit $P\in\mathbb{K}_{n-1}[X]$. D'après le théorème d'interpolation, le polynôme $\tilde P=\sum_{k=1}^nP(x_k)L_k$ est l'unique polynôme de $\mathbb{K}_{n-1}[X]$ tel que
  $$\forall i\in[\![1,n]\!]\quad\tilde P(x_i)=P(x_i).$$
  On en déduit que $P=\tilde P$ et par conséquent $P$ est une combinaison linéaire de $(L_1,\dots,L_n)$. De plus, pour tout $k\in[\![1,n]\!]$, on a $\deg(L_k)=n-1$ donc $L_k\in\mathbb{K}_{n-1}[X]$. On en déduit que la famille $(L_1,\dots,L_n)$ est génératrice de $\mathbb{K}_{n-1}[X]$.

Finalement, on a montré que $(L_1,\dots,L_n)$ est une base de $\mathbb{K}_{n-1}[X]$ et la famille des coordonnées dans cette base d'un polynôme $P$ de $\mathbb{K}_{n-1}[X]$ est $\big(P(x_1),\dots,P(x_n)\big)$.

#### Décomposition dans une base quelconque
Dans le cas d'une famille quelconque, on peut énoncer le théorème de décomposition (analogue au théorème 22 de la page ci-contre) à l'aide de familles à support fini.

**Théorème 23 (Décomposition dans une base quelconque)**
Si $(e_i)_{i\in I}$ est une base de $E$, alors, pour tout vecteur $x\in E$, il existe une unique famille presque nulle $(\lambda_i)_{i\in I}\in\mathbb{K}^{(I)}$ telle que :
$$x=\sum_{i\in I}\lambda_ie_i.$$

**Terminologie** La famille à support fini $(\lambda_i)_{i\in I}$ ci-dessus est aussi appelée famille des **coordonnées** (ou **composantes**) de $x$ dans la base $(e_i)_{i\in I}$.

**Ex. 59.** La famille $(X^k)_{k\in\mathbb{N}}$ est une base de $\mathbb{K}[X]$, appelée **base canonique** de $\mathbb{K}[X]$. Les coefficients d'un polynôme $P\in\mathbb{K}[X]$ sont les coordonnées de ce polynôme dans la base canonique de $\mathbb{K}[X]$.

## IV Sous-espaces affines
### 1 Translation

**Définition 18**
Si $a$ est un élément d'un espace vectoriel $E$, l'application de $E$ dans $E$ définie par $x\mapsto a+x$ est appelée **translation** de vecteur $a$. On la note $t_a$.

**Proposition 24**
- Pour tout $a\in E$ et $b\in E$, on a $t_a\circ t_b=t_{a+b}=t_b\circ t_a$.
- Pour tout $a\in E$, la translation $t_a$ est bijective et $t_a^{-1}=t_{-a}$.

**Démonstration.**
- On constate que, pour $x\in E$, on a $(t_a\circ t_b)(x)=a+(b+x)$, $t_{a+b}(x)=(a+b)+x$ et $(t_b\circ t_a)(x)=b+(a+x)$. On conclut par associativité et commutativité de la loi $+$.
- La translation $t_a$ est bijective et admet pour réciproque la translation $t_{-a}$, puisque :
  $$t_a\circ t_{-a}=t_{-a}\circ t_a=t_0=\mathrm{Id}_E.\qquad\square$$

## L2 p. 24
### 2 Sous-espace affine

[FIGURE p.24 : droite affine $\mathcal{F}$ passant par les points $a$ et $x$, parallèle à la droite vectorielle $F$ passant par l'origine $O$, qui porte le vecteur $x-a$ ; axes du repère]

**Notation** Pour $a\in E$, et pour $F$ sous-espace vectoriel de $E$, on note :
$$a+F=\{a+f\mid f\in F\}=t_a(F).$$

**Remarque** Pour $x\in E$, on a $x\in\mathcal{F}=a+F$ si, et seulement si, $x-a\in F$.

**Lemme 25**
Soit $a\in E$ et $F$ un sous-espace vectoriel de $E$. L'ensemble $a+F$ est un sous-espace vectoriel de $E$ si, et seulement si, $a\in F$ ; dans ce cas on a $a+F=F$. (Démonstration page 859)

**Lemme 26**
Soit $a\in E$ et $a'\in E$ ainsi que $F$ et $F'$ deux sous-espaces vectoriels de $E$. Alors, on a $a+F=a'+F'$ si, et seulement si, $F=F'$ et $a'-a\in F$. (Démonstration page 859)

**Définition 19**
On dit qu'une partie $\mathcal{F}$ de $E$ est un **sous-espace affine de $E$** s'il existe un vecteur $a\in E$ et un sous-espace vectoriel $F$ de $E$ tels que $\mathcal{F}=a+F$.

**Terminologie** [Exo 22.13] Une telle partie $\mathcal{F}$ est alors appelée **sous-espace affine de $E$ passant par $a$ et dirigé par $F$**. D'après le lemme précédent, le sous-espace vectoriel $F$ est unique ; il est appelé la **direction** du sous-espace affine $\mathcal{F}$.

**Remarques**
- Un sous-espace affine $\mathcal{F}=a+F$ est non vide puisqu'il contient le vecteur $a$.
- Un singleton est un sous-espace affine dont la direction est le sous-espace trivial $\{0\}$.

**Proposition 27**
Si $\mathcal{F}$ est le sous-espace affine de $E$ passant par $a\in E$ et dirigé par un sous-espace vectoriel $F$ de $E$, alors pour tout $a'\in\mathcal{F}$, on a $\mathcal{F}=a'+F$.

**Démonstration.** Conséquence du lemme précédent puisque si $a'\in\mathcal{F}$ alors $a'-a\in F$. $\square$

**Droite affine** Lorsque la direction $F$ de $\mathcal{F}$ est une droite vectorielle, c'est-à-dire lorsqu'il existe un vecteur $u$ non nul tel que $F=\mathrm{Vect}\{u\}$, le sous-espace affine $\mathcal{F}$ est appelé **droite affine**.

**Ex. 60.** Tout sous-espace vectoriel $F$ de $E$ est un sous-espace affine de $E$, et il est sa propre direction, comme le prouve l'égalité $F=0+F$. Inversement, un sous-espace affine $\mathcal{F}$ est un sous-espace vectoriel si, et seulement si, $0\in\mathcal{F}$.

**Ex. 61.** L'ensemble $\mathcal{F}=\{(1+t,-4-2t,3t)\mid t\in\mathbb{R}\}$ est un sous-espace affine de $\mathbb{R}^3$ : c'est le sous-espace affine passant par le point $(1,-4,0)$ et dirigé par la droite vectorielle $\mathrm{Vect}\big((1,-2,3)\big)$. Ici, $\mathcal{F}$ est donc une droite affine.

## L2 p. 25
### 3 Intersection de deux sous-espaces affines

**Proposition 28**
Soit $\mathcal{F}$ et $\mathcal{G}$ deux sous-espaces affines de $E$, de directions respectives $F$ et $G$. Alors :
- soit $\mathcal{F}\cap\mathcal{G}$ est vide ;
- soit $\mathcal{F}\cap\mathcal{G}$ est un sous-espace affine de direction $F\cap G$.

(Démonstration page 859)

#### Interprétation graphique dans l'espace $\mathbb{R}^3$

[FIGURE p.25 : premier cas, droite $\mathcal{F}$ parallèle au plan $\mathcal{G}$, située au-dessus de lui]
[FIGURE p.25 : deuxième cas, droite $\mathcal{F}$ contenue dans le plan $\mathcal{G}$, avec un point $a$]
[FIGURE p.25 : troisième cas, droite $\mathcal{F}$ traversant le plan $\mathcal{G}$ en un point $a$]

- Dans le premier cas, $\mathcal{F}\cap\mathcal{G}$ est vide.
- Dans le deuxième, on a $\mathcal{F}\subset\mathcal{G}$. L'intersection est le sous-espace affine $\mathcal{F}$, qui est dirigé par une droite vectorielle. C'est donc une droite affine.
- Dans le troisième cas, $\mathcal{F}\cap\mathcal{G}$ est réduit à un point. Le sous-espace affine $\mathcal{F}\cap\mathcal{G}$ est donc dirigé par le sous-espace vectoriel $\{0\}$.

## L2 p. 29
**Proposition 18**
- Supposons que $x$ soit combinaison linéaire des vecteurs $x_1,\dots,x_n$. Il existe alors des scalaires $\lambda_1,\dots,\lambda_n$ tels que $x=\sum_{i=1}^n\lambda_ix_i$. On a alors $1x+\sum_{i=1}^n(-\lambda_i)x_i=0$ ; par suite, la famille $(x_1,\dots,x_n,x)$ est liée.
- Supposons la famille $(x_1,\dots,x_n,x)$ liée. Alors il existe des scalaires $\alpha,\lambda_1,\dots,\lambda_n$ non tous nuls tels que :
  $$\alpha x+\sum_{i=1}^n\lambda_ix_i=0.$$
  - Si $\alpha=0$, alors on a $\sum_{i=1}^n\lambda_ix_i=0$ avec les $\lambda_i$ non tous nuls, ce qui est impossible puisque la famille $(x_1,\dots,x_n)$ est libre.
  - Par suite, $\alpha$ est non nul et l'on peut alors écrire :
    $$x=-\sum_{i=1}^n\frac{\lambda_i}{\alpha}x_i,$$
    ce qui prouve $x\in\mathrm{Vect}(x_1,\dots,x_n)$.

**Lemme 25** Supposons que $a+F$ soit un sous-espace vectoriel. Alors il contient $0$ et il existe alors $f\in F$ tel que $a+f=0$ donc $a=-f$ ; on en déduit $a\in F$.
Réciproquement, supposons $a\in F$. Alors :
- tout $a+f$ avec $f\in F$ est élément de $F$ puisque $F$ est un sous-espace vectoriel ;
- si $f\in F$, alors l'écriture $f=a+(f-a)$ montre que $f\in a+F$.

On en déduit que $a+F=F$, ce qui prouve la réciproque ainsi que la dernière affirmation.

**Lemme 26**
- Supposons $a+F=a'+F'$.
  - Comme $a'\in a'+F'=a+F$, on a $a'\in a+F$ et donc $a'-a\in F$. Par symétrie, on a aussi $a-a'\in F'$.
  - Montrons que $F'\subset F$. Soit $x'\in F'$. On a alors $a'+x'\in a'+F'$ et donc $a'+x'\in a+F$. Par suite, il existe $x\in F$ tel que $a'+x'=a+x$ et donc $x'=a-a'+x$. Comme $a-a'$ et $x$ sont éléments du sous-espace vectoriel $F$, on en déduit $x'\in F$. Par symétrie, on obtient $F\subset F'$, ce qui entraîne $F=F'$.
- Réciproquement, supposons $F=F'$ et $a'-a\in F$. On a alors $a'-a\in F'$.
  - Montrons $a+F\subset a'+F'$. Soit $x\in a+F$. Il existe alors $y\in F$ tel que $x=a+y$ et donc $x=a'+(a-a'+y)$. Comme $a'-a$ et $y$ sont deux éléments du sous-espace vectoriel $F=F'$, on en déduit $a-a'+y\in F'$ et donc $x\in a'+F'$.
  - Par symétrie, on obtient $a'+F'\subset a+F$, ce qui entraîne $a'+F'=a+F$.

**Proposition 28** Supposons $\mathcal{F}\cap\mathcal{G}\neq\varnothing$ ; soit donc $a\in\mathcal{F}\cap\mathcal{G}$. Pour tout $x$ de $E$, on a :
$$x\in\mathcal{F}\Leftrightarrow x-a\in F\quad\text{et}\quad x\in\mathcal{G}\Leftrightarrow x-a\in G.$$
Ainsi, $x\in\mathcal{F}\cap\mathcal{G}\Leftrightarrow x-a\in F\cap G$. On en déduit que $\mathcal{F}\cap\mathcal{G}=a+F\cap G$.

## L6 p. 4
## Équations linéaires

**Définition :** *On appelle **équation linéaire**, une équation de la forme $f(x)=y_0$, où $f:E\to F$ est une application linéaire entre deux $\mathbb K$-espaces vectoriels, $y_0$ est un vecteur de $F$ et $x\in E$ est l'inconnue de l'équation.*
*Si $p$ et $n$ sont deux entiers naturels, on appelle **système d'équations linéaires** de $n$ équations à $p$ inconnues $x_1,\dots,x_p$, toute équation de la forme :*
$$\left\{\begin{array}{lcl}a_{1,1}\cdot x_1+a_{1,2}\cdot x_2+\dots+a_{1,p}\cdot x_p&=&y_1\\ a_{2,1}\cdot x_1+a_{1,2}\cdot x_2+\dots+a_{1,p}\cdot x_p&=&y_2\\ &\vdots&\vdots\\ a_{n,1}\cdot x_1+a_{n,2}\cdot x_2+\dots+a_{n,p}\cdot x_p&=&y_n\end{array}\right.$$
*avec les coefficients $a_{i,j}\in\mathbb K$ et $y_j$ connus.*

### Exemples :
- Les droites du plan sont caractérisées par la donnée d'un système d'une équation à deux inconnues de la forme $a\cdot x+b\cdot y=c$, où le vecteur $(a,b)$ est non nul.
- Les plans de l'espace sont caractérisé par un système d'une seule équation à trois inconnues de la forme $a\cdot x+b\cdot y+c\cdot z=d$ où le vecteur $(a,b,c)$ est non nul. Les droites de l'espace $\mathbb R^3$ sont caractérisées par un système de deux équations linéaires à trois inconnues, de la forme $\left\{\begin{array}{l}a\cdot x+b\cdot y+c\cdot z=d\\ a'\cdot x+b'\cdot y+c'\cdot z=d'\end{array}\right.$, avec les vecteurs $(a,b,c)$ et $(a',b',c')$ non colinéaires.
- Toute équation différentielle linéaire d'ordre 1 de la forme $a(x)\cdot y'+b(x)\cdot y=f(x)$ définie sur un intervalle $I$ où la fonction continue $a(\cdot)$ ne s'annule pas (les deux autres fonctions $b(\cdot)$ et $f(\cdot)$ étant également continues) peut être interprétée comme une équation linéaire dont les solutions de l'équation homogène associée forment un espace vectoriel de dimension 1.
- De même, toute équation différentielle d'ordre 2 de la forme $a\cdot y''+b\cdot y'+c\cdot y=f(x)$, avec $a\neq0$ correspond à une équation linéaire. L'ensemble des solutions de l'équation homogène associée forment un espace de dimension 2.

## L6 p. 11
### Isomorphismes d'espaces vectoriels de dimension finie

**Méthode 18.9. — Comment montrer que $f\in\mathcal L(E,F)$ est un isomorphisme**
Soit $f\in\mathcal L(E,F)$ une application linéaire entre deux espaces vectoriels de dimensions finies. La **caractérisation des isomorphismes en dimension finie** est incontournable. Pour prouver que $f$ est un isomorphisme de $E$ sur $F$.
1. On vérifie que $\dim E=\dim F$ (sinon, il ne peut exister d'isomorphisme de $E$ sur $F$ !)
2. On montre que $f:E\to F$ est injective (en vérifiant que son noyau est réduit à $\{0_E\}$).
3. On peut conclure à l'aide du **théorème 18.17**.

**Mise en œuvre : exercice 18.13**

**Exemple :** soit $E=\mathbb R_n[X]$ $\Phi$ l'application qui à tout polynôme $P$ de $\mathbb R_n[X]$ associe le polynôme $\Phi(P)$ défini par $\Phi(P)(X)=P(X+1)+P(X)$. Montrons que $\Phi$ est un automorphisme de $E$.

0. Montrons que $\Phi$ est un endomorphisme de $E$.
- On vérifie tout d'abord que $\Phi$ est une application linéaire :
Spot $(P,Q)\in E^2$, $(\lambda,\mu)\in\mathbb R^2$. On a
$$\begin{array}{rcl}\Phi(\lambda\cdot P+\mu\cdot Q)(X)&=&(\lambda\cdot P+\mu\cdot Q)(X+1)+(\lambda\cdot P+\mu\cdot Q)(X)\\ &=&\lambda\cdot P(X+1)+\mu\cdot Q(X+1)+\lambda\cdot P(X)+\mu\cdot Q(X)\\ &=&\lambda\left[P(X+1)+P(X)\right]+\mu\left[Q(X+1)+Q(X)\right]\end{array}$$
Ainsi $\Phi(\lambda\cdot P+\mu\cdot Q)=\lambda\Phi(P)+\mu\Phi(Q)$. $\Phi$ est bien linéaire.
- De plus, pour tout $P\in\mathbb R_n[X]$, $\Phi(P)\in\mathbb R_n[X]$. Plus précisément, on vérifie aisément que pour tout polynôme $P\in\mathbb R_n[X]$, $\Phi(P)$ a le même degré que $P$.

1. Déterminons le noyau de $\Phi$. Soit $P\in E$, tel que $\Phi(P)=0_{\mathbb R_n[X]}$. Comme $P$ et $\Phi(P)$ ont même degré, une solution de cette équation a pour degré $-\infty$ (le degré du polynôme nul). Ainsi, $P$ est nécessairement le polynôme nul. Par conséquent $\mathrm{Ker}\,\Phi=\{0_{\mathbb R_n[X]}\}$. $\Phi$ est donc injectif.
2. On peut conclure à l'aide du **théorème 18.17** que $\Phi:E\to E$ est un automorphisme de $E$.

## Équations linéaires

**Méthode 18.10. — Comment résoudre une équation linéaire**
Étant donné une équation de la forme $f(x)=a$, avec $f:E\to F$ une application linéaire et $a\in F$, le principe de résolution est toujours le même :
1. Trouver une solution particulière $x_0$ à l'équation ; lorsque ceci est impossible, l'équation n'admet aucune solution.
2. Résoudre alors l'équation $f(x)=a\iff f(x)=f(x_0)\iff f(x-x_0)=0\iff x-x_0\in\mathrm{Ker}\,f$ en détaillant le noyau $\mathrm{Ker}\,f$.
3. Les solutions sont la somme d'une solution particulière $x_0$ avec les solutions à l'équation $f(u)=0$.

**Mise en œuvre : exercice 18.14**

## L6 p. 12
**Exemple :** résolvons dans $\mathbb R[X]$ l'équation $P(X+1)=X\cdot P'(X)+1$.
Posons l'application $f:\begin{array}{rcl}\mathbb R[X]&\to&\mathbb R[X]\\ P(X)&\mapsto&P(X+1)-X\cdot P'(X)\end{array}$. Il est clair que cette application est linéaire. L'équation à résoudre se transforme donc en l'équation :
$$f(P)=1\ ,\ \text{d'inconnue }P(X)\in\mathbb R[X].$$
On est en présence d'une équation affine.

1. **Recherche d'une solution particulière :** une solution évidente est le polynôme $P(X)=1$
2. **Calcul de $\mathrm{Ker}\,f$ :**
Soit $P_0(X)$ dans $\mathrm{Ker}\,f$. On désigne par $d$ un entier strictement positif et supérieur ou égal à $\deg(P_0)$ de sorte que l'application :
$$f_d:\begin{array}{rcl}\mathbb R_d[X]&\to&\mathbb R_d[X]\\ P(X)&\mapsto&P(X+1)-X\cdot P'(X)\end{array}$$
est bien définie puisque si $P(X)$ est de degré inférieur ou égal à $d$, il en est de même de $f_d(P)$. De plus, le polynôme $P_0(X)\in\mathbb R_d[X]$ appartient au noyau de $f_d$. On vient ainsi de transposer le problème en dimension finie égale à $\dim(\mathbb R_d[X])=d+1$.
Étudions l'endomorphisme $f_d$ en examinant par exemple l'image par $f_d$ de la base canonique $(1,X,\dots,X^d)$.
Si l'entier $k$ est fixé entre 0 et $d$, alors on peut appliquer la formule du binôme de Newton dans $\mathbb R[X]$, ce qui donne :
$$f_d(X^k)=(X+1)^k-k\cdot X^k=\sum_{j=0}^{k-1}\binom kj\cdot X^j+(1-k)\cdot X^k.$$
On en déduit que la famille des polynômes $(f_d(1),f_d(X^2),\dots,f_d(X^d))$ est à degrés deux à deux distincts, ce qui implique que cette famille est libre. De plus, il s'agit d'une famille de vecteurs dans l'image $\mathrm{Im}(f_d)$. Le rang de l'endomorphisme $f_d$ est supérieur ou égal à $d$ et par le **théorème du rang** :
$$\dim(\mathrm{Ker}(f_d))\leqslant1.$$
Enfin, les polynômes $f_d(1)=1$ et $f_d(X)=1$ sont égaux, ou encore $f_d(X-1)=0$. On en déduit que le noyau $\mathrm{Ker}\,f_d$ n'est pas réduit à $\{0\}$ et donc $\dim(\mathrm{Ker}(f_d))=1$. En outre, l'inclusion $\mathrm{Vect}(X-1)\subset\mathrm{Ker}(f_d)$ se transforme en égalité d'ensembles par les dimensions.
On conclut que $P_0(X)\in\mathrm{Vect}(X-1)$ et donc :
$$\mathrm{Ker}(f)=\mathrm{Vect}(X-1).$$
3. **Conclusion :**
La structure affine de l'équation envisagée implique que les solutions forment un sous-espace affine de $\mathbb R[X]$. Plus précisément, il s'agit du sous-espace affine passant par le polynôme constant égal à 1 et dirigé par $\mathrm{Vect}(X-1)$. Les solutions sont exactement les polynômes $1+\lambda\cdot(X-1)$, lorsque $\lambda$ décrit $\mathbb R$.

## L9 p. 18
Chapitre 22. Applications linéaires

**V Équations linéaires**

**Proposition 28**
Soit $u \in \mathcal{L}(E,F)$ et $b \in F$. Si l'ensemble $\mathcal{F}_b$ des solutions de l'**équation linéaire** $u(x) = b$ est non vide, alors on a :
$$\mathcal{F}_b = x_0 + \mathrm{Ker}\,u = \{x_0 + x_K \mid x_K \in \mathrm{Ker}\,u\}$$
où $x_0$ désigne une solution (quelconque) de cette équation.

**Démonstration.** Supposons l'ensemble $\mathcal{F}_b$ non vide ; soit alors $x_0$ une solution de l'équation $u(x) = b$. Pour $x \in E$, on a, par linéarité de $u$ :
$$x \in \mathcal{F}_b \iff u(x) = b \iff u(x) = u(x_0) \iff u(x - x_0) = 0 \iff x - x_0 \in \mathrm{Ker}\,u.$$
On a donc $\mathcal{F}_b = x_0 + \mathrm{Ker}\,u$. $\square$

On a déjà rencontré le résultat précédent dans divers contextes ; énoncé sous la forme : « pour obtenir toutes les solutions de l'équation linéaire $u(x) = b$, il suffit d'en connaître une (alors appelée *solution particulière*) et de lui ajouter toutes les solutions (ou encore la *solution générale*) de l'**équation homogène associée**, $u(x) = 0$ ».

**Ex. 32.** Soit deux fonctions $a$ et $b$ continues sur un intervalle d'intérieur non vide $I$ de $\mathbb{R}$, ainsi que l'équation différentielle linéaire du premier ordre :
$$y' + a(x)y = b(x). \qquad (*)$$
On sait, d'après le chapitre 8, que l'équation $(*)$ possède (au moins) une solution $f_0$, et que $f_0$ est de classe $\mathcal{C}^1$ puisque $f_0' = b - af_0$ est continue, par continuité de $a$ et $b$.
En utilisant l'application linéaire :
$$u : \mathcal{C}^1(I,\mathbb{R}) \to \mathcal{C}^0(I,\mathbb{R}),\ f \mapsto \big(x \mapsto f'(x) + a(x)f(x)\big),$$
le théorème précédent nous dit que l'ensemble des fonctions solutions de $(\star)$ est :
$$f_0 + \mathrm{Ker}\,u = \{f_0 + f \mid f \in \mathrm{Ker}\,u\}.$$
Remarquons que le sous-espace vectoriel $\mathrm{Ker}\,u$ est l'ensemble des solutions de l'équation homogène associée, qui ici, est une droite vectorielle.

**Ex. 33.** On dispose d'un résultat analogue pour les solutions d'une équation différentielle linéaire du second ordre à coefficients constants ; le sous-espace vectoriel des solutions de l'équation homogène est, cette fois, engendré par deux fonctions.

798

## L9 p. 19
V Équations linéaires

**Ex. 34.** Soit un système linéaire tel que ceux rencontrés au chapitre 19 :
$$(\mathcal{S}) : \begin{cases} a_{1,1}x_1 + \cdots + a_{1,j}x_j + \cdots + a_{1,p}x_p = b_1\\ \qquad\vdots\\ a_{i,1}x_1 + \cdots + a_{i,j}x_j + \cdots + a_{i,p}x_p = b_i\\ \qquad\vdots\\ a_{n,1}x_1 + \cdots + a_{n,j}x_j + \cdots + a_{n,p}x_p = b_n \end{cases}$$
avec $n \in \mathbb{N}^*$, $p \in \mathbb{N}^*$, $(a_{i,j})_{1 \leqslant i \leqslant n,\ 1 \leqslant j \leqslant p} \in \mathcal{M}_{n,p}(\mathbb{K})$ et $(b_1,\dots,b_n) \in \mathbb{K}^n$.
En utilisant l'application linéaire :
$$\varphi_A : \mathbb{K}^p \to \mathbb{K}^n,\ X \mapsto AX$$
le théorème précédent nous dit que, si le système est compatible, l'ensemble de ses solutions est :
$$X_0 + \mathrm{Ker}\,\varphi_A = \{X_0 + X \mid X \in \mathrm{Ker}\,\varphi_A\}$$
où $X_0$ est une solution particulière ; le sous-espace vectoriel $\mathrm{Ker}\,\varphi_A$ est l'ensemble des solutions du système homogène associé.

**Ex. 35.** Soit $(a,b) \in \mathbb{K}^2$. Considérons l'application :
$$\Delta : \mathbb{K}^{\mathbb{N}} \to \mathbb{K}^{\mathbb{N}},\ (u_n)_{n \in \mathbb{N}} \mapsto \big(u_{n+1} - au_n\big)_{n \in \mathbb{N}}.$$
On vérifie aisément que $\Delta$ est linéaire et que son noyau est constitué des suites géométriques de raison $a$, c'est-à-dire $\mathrm{Ker}\,\Delta = \mathrm{Vect}\big((a^n)_{n \in \mathbb{N}}\big)$.
L'ensemble des suites solutions de l'équation linéaire $\Delta\big((u_n)_{n \in \mathbb{N}}\big) = (b)_{n \in \mathbb{N}}$ est l'ensemble des suites arithmético-géométriques vérifiant :
$$\forall n \in \mathbb{N} \quad u_{n+1} = au_n + b. \qquad (\star)$$
Si $a \neq 1$, la suite constante $\left(\frac{b}{1-a}\right)_{n \in \mathbb{N}}$ vérifie $(\star)$ donc le théorème précédent affirme que l'ensemble des suites vérifiant $(\star)$ est :
$$\begin{aligned} \left(\frac{b}{1-a}\right)_{n \in \mathbb{N}} + \mathrm{Ker}\,\Delta &= \left(\frac{b}{1-a}\right)_{n \in \mathbb{N}} + \mathrm{Vect}\big((a^n)_{n \in \mathbb{N}}\big)\\ &= \left\{ \left(\frac{b}{1-a} + \lambda a^n\right)_{n \in \mathbb{N}} \mid \lambda \in \mathbb{K} \right\}. \end{aligned}$$

799
