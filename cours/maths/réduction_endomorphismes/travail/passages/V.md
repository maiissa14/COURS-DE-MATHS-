# Partie V : lignes du tableau

| R65 | Matrice 3×3 de L3 (exemple 2.2.1) : 4 valeur propre par deux vecteurs évidents, puis -1 par la trace et recherche de E_(-1) | exemple | L3:p16,24 | V.A.3 | garder L3 ; ERREURS L3 p.24 ; placé après la formule de la trace (R157) |
| R147 | Endomorphisme trigonalisable : il existe une base où sa matrice est triangulaire ; base de trigonalisation, u(e_k) dans Vect(e_1,…,e_k) (sup) ou Vect(e_k,…,e_n) (inf) | définition | L3:p16,L4:p9,L5:p7,L8:p6,L9:p24 | V.A.1 | contradiction C2 (triangulaire, ou triangulaire supérieure seulement) |
| R148 | Matrice trigonalisable (sur K) : semblable à une matrice triangulaire, A = PTP^(-1) | définition | L3:p17,L4:p9,L5:p8,L8:p6,L9:p24 | V.A.1 | mixte ; contradiction C2 ; préciser le corps (L8) |
| R149 | Diagonalisable entraîne trigonalisable, réciproque fausse | propriété | L3:p16,L8:p6 | V.A.1 | mixte ; contre-exemple : R163 |
| R150 | Les coefficients diagonaux d'une matrice triangulaire semblable à A (ou de T = Mat_B(u)) sont les valeurs propres avec multiplicité | remarque + preuve | L3:p17,L5:p8,L4:p9 | V.A.1 | mixte ; preuve courte de L3 |
| R151 | A trigonalisable si et seulement si l'endomorphisme canoniquement associé l'est, si et seulement si tout endomorphisme de matrice A l'est | proposition | L3:p17,L5:p8,L8:p7,L9:p25 | V.A.1 | garder L8 |
| R152 | u (ou A) est trigonalisable si et seulement si son polynôme caractéristique est scindé sur K | théorème | L3:p16-17,L4:p9,L5:p7,L8:p6-7,L9:p26 | V.A.2 | mixte ; endomorphisme et matrice ; énoncé au programme, preuve : R153 |
| R153 | Preuve de la caractérisation des endomorphismes trigonalisables (récurrence sur la dimension) | preuve | L4:p9,L9:p26 | V.A.2 | démonstration HP PT/PTSI (« La démonstration est hors programme ») ; garder L4 en entier ; ERREUR L4 p.9 (M au lieu de M') |
| R154 | Tout endomorphisme d'un C-espace vectoriel de dimension finie, toute matrice de M_n(C), est trigonalisable | corollaire + preuve | L3:p17,L4:p9,L5:p7-8,L8:p6-7,L9:p27 | V.A.2 | mixte ; preuve L3 (d'Alembert-Gauss) ; compléter « de dimension finie » (oublié dans L3) |
| R155 | Méthode : prouver qu'une matrice est trigonalisable | méthode | L8:p13 | V.A.2 | garder L8 |
| R156 | A = (3 a ; 2 1) : trigonalisable et non diagonalisable si et seulement si a = -1/2 | exemple | L8:p13-14 | V.A.2 | garder L8 |
| R157 | χ_u scindé : tr(u) = somme des m_i λ_i et det(u) = produit des λ_i^(m_i) ; de même pour A | propriété + preuves | L3:p17,L4:p10,L5:p7-8,L8:p6-7,L9:p17 | V.A.3 | mixte ; première preuve L3 (base de trigonalisation), deuxième preuve L4 (développement et identification) ; ERREUR L3 p.17 (χ_u au lieu de χ_A) |
| R158 | M dans M_n(C) : tr(M^k) = somme des m_λ(M) λ^k pour tout k | propriété | L4:p10 | V.A.3 | garder L4 (conséquence de la trigonalisabilité) |
| R159 | Trigonalisation en dimension 2 : cas λ_1 ≠ λ_2, cas λ double diagonalisable (u = λ id), cas λ double non diagonalisable (forme (λ 1 ; 0 λ)) | méthode + preuve | L4:p10 | V.B.1 | garder L4 ; HP PT/PTSI (« Aucune technique de trigonalisation effective n'est au programme ») |
| R160 | Trigonalisation en dimension 3 : discussion selon les valeurs propres et dim E_λ | méthode + preuve | L4:p10-11 | V.B.2 | garder L4 ; HP PT/PTSI (trigonalisation effective) ; ERREUR L4 p.11 (λ_1 et λ_2 au lieu de λ dans le cas de la racine triple) ; le cas dim E_λ = 1 (racine triple) est annoncé mais non traité |
| R161 | Méthode : trigonaliser A de M_3(K) quand χ_A = (X-λ)^2 (X-β) et dim E_λ(A) = 1 | méthode | L8:p14 | V.B.2 | garder L8 ; HP PT/PTSI (trigonalisation effective) |
| R162 | Matrice 3×3 de L8 (exemple 3.9) : trigonalisation complète | exemple | L8:p14-15 | V.B.2 | garder L8 ; suite de R141 ; HP PT/PTSI (trigonalisation effective) |
| R163 | A = (0 -1 ; 1 2) : trigonalisable, non diagonalisable | exemple | L3:p17,25 | V.A.2 | garder L3 (première question) ; ERREUR L3 p.25 (base de R^3 au lieu de R^2) |
| R164 | A = (0 -1 ; 1 2) : trigonalisation avec P = (1 1 ; -1 0), T = (1 -1 ; 0 1) | exemple | L3:p17,25 | V.B.1 | garder L3 (deuxième question) ; HP PT/PTSI (trigonalisation effective) |
| R165 | Endomorphisme (ou matrice) nilpotent, indice de nilpotence | définition | L4:p11 | V.C.1 | garder L4 ; compléter : indice = plus petit entier p ≥ 1 tel que u^p = 0 (E non nul) |
| R166 | Matrice 3×3 nilpotente de L4 | exemple | L4:p11 | V.C.1 | garder L4 ; seulement « elle est nilpotente » : la question sur l'indice n'est pas corrigée (écartée) |
| R167 | L'indice de nilpotence est au plus dim E, donc u^n = 0 | proposition + preuve | L4:p11-12,L2:p6 | V.C.1 | garder L4 ; L2 retrouve le résultat par Cayley-Hamilton |
| R168 | Indice maximal n : base (u^(n-1)(x), …, u(x), x) et matrice avec des 1 au-dessus de la diagonale, non diagonalisable | remarque | L4:p12 | V.C.1 | garder L4 |
| R169 | u nilpotent si et seulement si u est trigonalisable et 0 est sa seule valeur propre ; en particulier χ_u = X^n | proposition + preuve | L4:p12,L7:p10,L5:p8,L9:p29 | V.C.2 | garder L4 ; préciser « seule valeur propre » avec χ_u = X^n ; répond au mini-exercice 4 de L7 p.10 |
| R170 | Une matrice de M_n(C) est nilpotente si et seulement si χ_M = X^n | proposition | L2:p6,L9:p29 | V.C.2 | garder L2 ; preuve L2 : R171 |
| R318 | La matrice de u dans (e_1, …, e_n) est triangulaire supérieure si et seulement si chaque Vect(e_1, …, e_i) est stable par u ; u est trigonalisable si et seulement s'il existe des sous-espaces stables emboîtés F_0, …, F_n avec dim F_i = i | propriété | L9:p24 | V.A.1 | garder L9 (« interprétation géométrique ») ; justification comprise dans le texte |
| R319 | Trigonaliser sous forme triangulaire inférieure revient au même : prendre la base (e_n, …, e_1) ; ce n'est pas la transposée | remarque | L9:p25 | V.A.1 | garder L9 ; C2 : montre que les deux définitions sont équivalentes |
| R320 | Preuve de R151 : celle de R114 en remplaçant « diagonale » par « triangulaire supérieure » | preuve | L9:p25 | V.A.1 | preuve de R151, jusqu'ici sans preuve ; preuve modèle L9 p.18 (R114) |
| R321 | Si χ_u est scindé, on peut choisir l'ordre des valeurs propres sur la diagonale de la matrice triangulaire | remarque | L9:p26 | V.A.2 | garder L9 (« en adaptant la démonstration » de R153) |
| R322 | A est trigonalisable si et seulement si sa transposée l'est | propriété + preuve | L9:p27 | V.A.2 | garder L9 (exemple 40) ; même polynôme caractéristique (R73) |
| R323 | u trigonalisable et F stable par u : l'induit u_F est trigonalisable | propriété + preuve | L9:p27 | V.A.2 | garder L9 (exemple 41) ; preuve par R107 ; compléter : F ≠ {0_E} |
| R324 | Matrice 3×3 (0 3 3 ; -1 8 6 ; 2 -14 -10) : χ = X(X+1)^2, trigonalisable et non diagonalisable | exemple | L9:p27 | V.A.2 | garder L9 (exemple 42, première partie) |
| R325 | Même matrice : trigonalisation, base (u, v, w), T = (0 0 2 ; 0 -1 -1 ; 0 0 -1) | exemple | L9:p27-28 | V.B.2 | garder L9 (exemple 42, suite de R324) ; HP PT/PTSI (trigonalisation effective) ; vecteurs u, v, w renommés Y_1, Y_2, Y_3 |
| R326 | Méthode : trigonaliser un endomorphisme en complétant un vecteur propre en une base, puis en trigonalisant le bloc de taille n-1 ; variante avec une base de E_λ(u) | méthode | L9:p25 | V.B.3 | garder L9 ; HP PT/PTSI (trigonalisation effective) ; bloc A renommé A' |
| R327 | Un endomorphisme nilpotent n'a que 0 pour valeur propre, en dimension quelconque ; 0 est valeur propre si E ≠ {0_E} | propriété + preuve | L9:p3 | V.C.2 | garder L9 ; preuve directe par u^k(x) = λ^k x |
| R328 | Une matrice est nilpotente si et seulement si elle est semblable à une matrice triangulaire supérieure stricte ; en particulier, toute matrice triangulaire supérieure stricte est nilpotente | proposition + preuve | L9:p29 | V.C.2 | garder L9 ; traduction matricielle de R169 |
| R329 | En dimension n, un endomorphisme (une matrice de M_n(K)) est nilpotent si et seulement si son polynôme caractéristique est X^n | corollaire + preuve | L9:p29 | V.C.2 | garder L9 ; étend R170 (énoncé sur C) à K et aux endomorphismes ; reformulation de R169 et R152 |
| R330 | Un endomorphisme nilpotent (une matrice nilpotente) n'est diagonalisable que s'il est nul | propriété + preuve | L9:p20 | V.C.2 | garder L9 (exemple 28) ; conséquence de R135 |

# Passages sources

## L2 p. 6
- Considérons la matrice de l'endomorphisme induit $u_{|F}$ dans la base $(x, u(x), \ldots, u^{p-1}(x))$ et son polynôme caractéristique :
$$M = \mathrm{Mat}(u_{|F}) = \begin{bmatrix}0&0&\cdots&0&\lambda_0\\1&\ddots&\ddots&\vdots&\lambda_1\\0&\ddots&\ddots&0&\vdots\\\vdots&\ddots&\ddots&0&\vdots\\0&\cdots&0&1&\lambda_{p-1}\end{bmatrix} \quad\text{et}\quad \chi_{u_{|F}} = \chi_M = \begin{vmatrix}X&0&\cdots&0&-\lambda_0\\-1&\ddots&\ddots&\vdots&-\lambda_1\\0&\ddots&\ddots&0&\vdots\\\vdots&\ddots&\ddots&X&\vdots\\0&\cdots&0&-1&X-\lambda_{p-1}\end{vmatrix} = X^p - \sum_{k=0}^{p-1}\lambda_kX^k$$
par exemple au moyen de l'opération $L_1\leftarrow\sum_{k=1}^{p}X^{k-1}L_k$.
Comme $u^p(x) = \lambda_0x + \lambda_1u(x) + \cdots + \lambda_{p-1}u^{p-1}(x)$, on vient de montrer que $\chi_{u_{|F}}(u)(x) = 0_E$.
- Comme $\chi_{u_{|F}}$ divise $\chi_u$, il existe $P\in\mathbb{K}[X]$ tel que $\chi_u = P\times\chi_{u_{|F}}$. $\chi_u(u) = P(u)\circ\chi_{u_{|F}}(u)$ donc :
$$\chi_u(u)(x) = P(u)\big(\chi_{u_{|F}}(u)(x)\big) = P(u)(0_E) = 0_E$$
C'est bien ce que nous cherchions à démontrer. ■

Le polynôme minimal d'un endomorphisme divise donc le polynôme caractéristique. Ainsi, $\deg(\pi_u)\le\dim(E)$.

**Corollaire 7.15**
Le degré du polynôme minimal est inférieur ou égal à $\dim(E)$.

On peut déduire directement du théorème de Cayley-Hamilton un nouveau résultat (même si l'on peut démontrer ce dernier par des moyens plus élémentaires).

**Théorème 7.16**
Les racines du polynôme minimal d'un endomorphisme sont, comme pour le polynôme caractéristique, exactement ses valeurs propres.

**Démonstration**
Notons $\lambda_1,\ldots,\lambda_r$ les $r$ valeurs propres distinctes de $u\in\mathcal{L}(E)$. Elles sont déjà racines de $\pi_u$ en tant que polynôme annulateur :
$$(X-\lambda_1)\times\cdots\times(X-\lambda_r)\mid\pi_u$$
Mais comme le polynôme minimal divise le polynôme caractéristique, on peut écrire, en notant $m_i$ la multiplicité de la valeur propre $\lambda_i$,
$$\pi_u\mid(X-\lambda_1)^{m_1}\times\cdots\times(X-\lambda_r)^{m_r}$$
$\pi_u$ est donc de la forme $(X-\lambda_1)^{d_1}\times\cdots\times(X-\lambda_r)^{d_r}$ avec, pour tout $i\in[\![1,r]\!]$, $1\le d_i\le m_i$. ■

La recherche d'un polynôme minimal s'en trouve ainsi facilitée. En effet, si $\chi_M = (X-2)^2(X-5)$, il n'y a que deux expressions possibles pour $\pi_M$ : $\pi_M = (X-2)(X-5)$ ou $\pi_M = (X-2)^2(X-5)$.
Il suffit alors de calculer $(M-2I_n)(M-5I_n)$ pour pouvoir conclure.

**Proposition 7.17**
Une matrice de $\mathcal{M}_n(\mathbb{C})$ est nilpotente si, et seulement si, son polynôme caractéristique est $X^n$.

Donnons une nouvelle preuve de ce résultat déjà démontré dans le précédent chapitre de réduction.

**Démonstration**
[$\Longrightarrow$] Si $M$ est nilpotente, il existe $p\in\mathbb{N}^*$ tel que $X^p$ annule $M$. 0 est donc la seule valeur propre possible de $M$. Comme $M$ admet au moins une valeur propre (complexe), $\mathrm{Sp}(M) = \{0\}$ puis $\chi_M = X^n$.
[$\Longleftarrow$] Si $\chi_M = X^n$, d'après le théorème de Cayley-Hamilton, $M^n = 0$ donc $M$ est nilpotente. ■

On retrouve à nouveau la majoration de l'indice de nilpotence par la dimension de l'espace.

## L3 p. 16
Astuce classique : Quand on est en présence d'une matrice que l'on cherche à diagonaliser, on calcule la somme des colonnes. Si on trouve un vecteur colonne du type $\lambda\times\begin{pmatrix}1\\\vdots\\1\end{pmatrix}$, alors on peut conclure que $\lambda$ est valeur propre pour le vecteur propre $\begin{pmatrix}1\\\vdots\\1\end{pmatrix}$.
Explication : En notant $A=(C_1\ C_2\ \dots\ C_n)$ et $X=\begin{pmatrix}1\\\vdots\\1\end{pmatrix}$, on a $AX=A\times\begin{pmatrix}1\\\vdots\\1\end{pmatrix}=C_1+C_2+\dots+C_n$.
Et si on obtient $\lambda\times\begin{pmatrix}1\\\vdots\\1\end{pmatrix}=\lambda X$, alors on retrouve la définition d'une valeur propre et de son vecteur propre associé : $AX=\lambda X$ avec $X\neq0$.

Exemple 2.2.1. : Sans aucun calcul, déterminer une valeur propre et deux vecteurs propres associés, puis la 3ème valeur propre de la matrice $A=\begin{pmatrix}1&0&3\\-1&4&1\\2&0&2\end{pmatrix}$.

Tous les théorèmes énoncés dans la partie 2.1. s'appliquent également à la diagonalisation des matrices.

Théorème : Caractérisations
Soit $A\in M_n(K)$. Les propositions suivantes sont équivalentes :
(i) $A$ est diagonalisable.
(ii) L'endomorphisme de $K^n$ canoniquement associé à $A$ est diagonalisable.
(iii) Tout endomorphisme d'un $K$-espace vectoriel de dimension $n$ dont la matrice dans une base est $A$, est diagonalisable.
(iv) Il existe une base de $M_{n,1}(K)$ formée de vecteurs propres de $A$.
(v) La somme (directe) des sous-espaces vectoriels propres de $A$ est égale à $M_{n,1}(K)$.
(vi) La somme des dimensions des sous-espaces vectoriels propres de $A$ est égale à $n$.
(vii) Le polynôme caractéristique de $A$ est scindé sur $K$ et l'ordre de multiplicité de chaque valeur propre de $A$ est égal à la dimension du sous-espace vectoriel propre associé.

Théorème : Condition **suffisante** de diagonalisabilité
Soit $A\in M_n(K)$.
Si le polynôme caractéristique de $A$ est scindé sur $K$ et à racines simples, alors $A$ est diagonalisable.

Exemple 2.2.2. : Montrer que la matrice $A=\begin{pmatrix}0&3&-1\\2&1&-1\\2&-3&3\end{pmatrix}$ est diagonalisable. Puis diagonaliser $A$.
Exemple 2.2.3. : **De tête**, déterminer les valeurs propres de $A=\begin{pmatrix}1&0&4\\-1&4&2\\2&0&3\end{pmatrix}$.

3. Trigonalisation
3.1. Endomorphisme trigonalisable

Définition : Endomorphisme trigonalisable
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
On dit que $u$ est **trigonalisable** s'il existe une base de $E$ dans laquelle la matrice de $u$ est triangulaire (supérieure ou inférieure).

Remarques : • Les endomorphismes diagonalisables, sont trigonalisables.
• Dans la majorité des cas, on cherche une matrice triangulaire **supérieure**.
Vocabulaire : « Trigonaliser un endomorphisme $u$ » consiste à trouver une base de trigonalisation. C'est-à-dire une base $\mathcal{B}=(e_1;\dots;e_n)$ de $E$ vérifiant :
$\forall k\in[\![1;n]\!]$, $u(e_k)\in Vect(e_1;\dots;e_k)$ (pour une matrice triangulaire supérieure)

Théorème : Caractérisation par le polynôme caractéristique (admis)
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
$u$ est **trigonalisable** si et seulement si le polynôme caractéristique est scindé sur $K$.

## L3 p. 17
Conséquence
Tout endomorphisme d'un $\mathbb{C}$-espace vectoriel est trigonalisable.
Démonstration : Cela vient du théorème de d'Alembert-Gauss : tout polynôme à coefficients complexes est scindé sur $\mathbb{C}$. ❑

Propriété
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
Supposons que le polynôme caractéristique $\chi_u$ est scindé sur $K$.
C'est-à-dire que $\chi_u(X)=\prod_{i=1}^p(X-\lambda_i)^{m_{\lambda_i}(u)}$.
Alors $Tr(u)=\sum_{i=1}^pm_{\lambda_i}(u)\lambda_i$ et $\det(u)=\prod_{i=1}^p\lambda_i^{m_{\lambda_i}(u)}$.
Démonstration
Ces deux quantités ne dépendent pas de la base choisie.
On se place dans une base où la matrice de $u$ est triangulaire supérieure.
On a juste à lire les résultats sur la diagonale. ❑

Remarque : Cette propriété est vraie quand $u$ est diagonalisable.

3.2. Matrice trigonalisable

Définition : matrice trigonalisable
Soit $A\in M_n(K)$.
On dit que $A$ est **trigonalisable** si $A$ est semblable à une matrice triangulaire.
Autrement dit, s'il existe $P\in GL_n(K)$ et $T$ triangulaire, telles que $A=PTP^{-1}$.

Remarque : Une autre définition équivalente est de dire que $A$ est trigonalisable si l'endomorphisme canoniquement associé à $A$ est lui-même trigonalisable.
Remarque : Si $T$ est triangulaire, alors les coefficients diagonaux sont nécessairement les valeurs propres de $T$, avec leur multiplicité.
En effet, $\det(XI_n-T)=\prod_{i=1}^n(X-t_{i,i})$ où les $t_{i,i}$ sont les coefficients de la diagonale de $T$.

Théorème : Caractérisation par le polynôme caractéristique (admis)
Soit $A\in M_n(K)$.
$A$ est **trigonalisable** si et seulement si le polynôme caractéristique est scindé sur $K$.

Conséquence
Toute matrice de $M_n(\mathbb{C})$ est trigonalisable.

Exemple 3.2.1. : Montrer que $A=\begin{pmatrix}0&-1\\1&2\end{pmatrix}$ est trigonalisable, mais pas diagonalisable. Puis trigonaliser $A$.

Propriété
Soit $A\in M_n(K)$.
Supposons que le polynôme caractéristique $\chi_u$ est scindé sur $K$.
C'est-à-dire que $\chi_A(X)=\prod_{i=1}^p(X-\lambda_i)^{m_{\lambda_i}(A)}$.
Alors $Tr(A)=\sum_{i=1}^pm_{\lambda_i}(A)\lambda_i$ et $\det(A)=\prod_{i=1}^p\lambda_i^{m_{\lambda_i}(A)}$.

4. Applications : Puissances d'une matrice diagonalisable

Propriété
Soit $A$ une matrice **diagonalisable**. de $Mp(K)$ (ajout à la suite)
Alors $\exists P\in GL_p(K)$, $\exists D$ diagonale, $A=PDP^{-1}$.
Alors $\forall n\in\mathbb{N}$, $A^n=PD^nP^{-1}$.
Démonstration par récurrence
Soit $A$ une matrice **diagonalisable**.
Alors $\exists P\in GL_n(K)$, $\exists D$ diagonale, $A=PDP^{-1}$.

## L3 p. 24
Exemple 2.2.1 :
Notons $A=\begin{pmatrix}1&0&3\\-1&4&1\\2&0&2\end{pmatrix}$, Notons $A=(C_1\ C_2\ C_3)$ ; on constate que $C_1+C_2+C_3=\begin{pmatrix}4\\4\\4\end{pmatrix}$
donc 4 est valeur propre et $\begin{pmatrix}1\\1\\1\end{pmatrix}$ est un vecteur propre associé à 4.
Notons $B_0=(e_1,e_2,e_3)$ la base canonique de $\mathbb{R}^3$ et $u$ l'endomorphisme canoniquement associé à $A$
ainsi $u:\mathbb{R}^3\to\mathbb{R}^3$, $\begin{pmatrix}x\\y\\z\end{pmatrix}\mapsto\begin{pmatrix}x+3z\\-1x+4y+z\\2x+2z\end{pmatrix}=u\begin{pmatrix}x\\y\\z\end{pmatrix}$ (rose : on l'obtient en calculant $A\times\begin{pmatrix}x\\y\\z\end{pmatrix}\in M_{3,1}(\mathbb{R})$)
on constate que $u(e_2)=4e_2$ (2e colonne de $A$) ainsi $e_2=\begin{pmatrix}0\\1\\0\end{pmatrix}$ est ainsi vecteur propre associé à 4.
(rose) Remarque : 4 est valeur propre (au moins) double. 4 peut-il être valeur propre triple ?
(rose) Si c'était le cas, on aurait $\chi_A(X)=(X-4)^3$, $A$ (éventuelle) semblable à $\begin{pmatrix}4&0&0\\0&4&0\\0&0&4\end{pmatrix}=4I_3$ impossible ou $u=4id_E$
Pour trouver la 3e (on est sûrs qu'elle existe) valeur propre : $\lambda$
On a : $Tr(A)=4+4+\lambda$ donc $7=8+\lambda$ donc $\lambda=-1$
Recherche de $E_{-1}(A)$ =
système on résout : $AX=-1X$ ou $-1X-AX=0$ avec $X=\begin{pmatrix}x\\y\\z\end{pmatrix}\neq0$ ou $(1I_3-A)X=0$
or $-1I_3-A=\begin{pmatrix}-2&0&-3\\1&-5&-1\\-2&0&-3\end{pmatrix}$
$\begin{cases}x+3z=-x\\-x+4y+z=-y\\2x+2z=-z\end{cases}\iff\begin{cases}2x+3z=0\\-x+5y+z=0\\2x+3z=0\end{cases}$ donc $-1$ n'est pas valeur propre
on cherche la dimension du noyau, donc on cherche le rang, donc on échelonne pour obtenir le nombre de pivots non nuls
$rg=2$ donc $\dim E_{-1}(A)=1$
$\iff\begin{cases}x=-\frac32z\\y=\frac15\left(-\frac32z-z\right)=-\frac12z\end{cases}$ avec $z=2$ on a : $E_{-1}(A)=Vect\begin{pmatrix}-3\\-1\\2\end{pmatrix}$ ; on a $3C_1+C_2=2C_3$

## L3 p. 25
Exemple 2.2.2 :
$A=\begin{pmatrix}0&3&-1\\2&1&-1\\2&-3&3\end{pmatrix}$
$\det(XI_3-A)=\begin{vmatrix}X&-3&1\\-2&X-1&1\\-2&3&X-3\end{vmatrix}\underset{L_2\leftarrow L_2-L_3}{=}\begin{vmatrix}X&-3&1\\0&X-4&4-X\\-2&3&X-3\end{vmatrix}=\begin{vmatrix}X&-2&1\\0&0&4-X\\-2&X&X-3\end{vmatrix}$
$\underset{\text{dvp }L_2}{=}-(4-X)\begin{vmatrix}X&-2\\-2&X\end{vmatrix}=(X-4)[X^2-4]=(X-4)(X-2)(X+2)$
→ scindé sur $\mathbb{R}$ est à racine simple dc $A$ est diagonalisable.
↳ 3 valeurs propres simples
$1\le\dim E_\lambda(A)\le m_\lambda(A)$ or $m_{-2}(A)=m_2(A)=m_4(A)=1$ donc $\dim E_{-2}(A)=\dim E_2(A)=\dim E_4(A)=1$

Exemple 3.2.1 :
$A=\begin{pmatrix}0&-1\\1&2\end{pmatrix}$ ; $\det(XI_2-A)=\begin{vmatrix}X&1\\-1&X-2\end{vmatrix}=X(X-2)+1=X^2-2X+1=(X-1)^2$
$\chi_A(X)$ est scindé sur $\mathbb{R}$ donc $A$ est trigonalisable
1 est valeur propre double $Sp(A)=\{1\}$
donc $1\le\dim E_1(A)\le2$
$\dim E_1(A)\neq2$ car il n'y a qu'une seule relation de dépendance sur les colonnes de $1I_2-A=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$
Si $\dim E_1(A)=2$ alors $A$ est diagonalisable et $A$ est semblable à $\begin{pmatrix}1&0\\0&1\end{pmatrix}=I_2$ ce qui est faux.
Choisir $\begin{pmatrix}x\\y\end{pmatrix}$ pour que $\left(\begin{pmatrix}1\\-1\end{pmatrix};\begin{pmatrix}x\\y\end{pmatrix}\right)$ soit une base de $\mathbb{R}^3$
Par exemple, $\begin{pmatrix}1\\0\end{pmatrix}$. Trouver $a$
On a $T=P^{-1}AP=\frac11\begin{pmatrix}0&-1\\1&1\end{pmatrix}\begin{pmatrix}0&-1\\1&2\end{pmatrix}\begin{pmatrix}1&1\\-1&0\end{pmatrix}$
En fait : $A=PTP^{-1}\iff AP=PT$
$P=(C_1\ C_2)$ donc $AP=(AC_1\ AC_2)$ ; $PT=(1C_1\ \ aC_1+C_2)$
$A=PTP^{-1}\iff\begin{cases}AC_1=1C_1\ \text{(on le savait)}\\AC_2=aC_1+C_2\end{cases}$ (sous $AC_2$ : colonne 1 de $A$)
$\iff\begin{pmatrix}0\\1\end{pmatrix}=a\begin{pmatrix}1\\-1\end{pmatrix}+\begin{pmatrix}1\\0\end{pmatrix}\iff\begin{cases}0=a+1\\1=-a+0\end{cases}\iff a=-1$
(en grand, en bas de page) $A^{-1}=\dfrac{1}{\det(A)}\times coef(A)^T$ ; $Adj(A)$

## L4 p. 9
## III | Trigonalisation d'un endomorphisme

### 1 – Définition

**Définition 6.26 : Trigonalisabilité**
- Un endomorphisme $u$ de $E$ est dit trigonalisable s'il existe une base de $E$ dans laquelle la matrice de $u$ est triangulaire supérieure.
- Une matrice est dite trigonalisable si elle est semblable à une matrice triangulaire supérieure.

**Théorème 6.27**
$u$ est trigonalisable si et seulement si son polynôme caractéristique est scindé.

Toute matrice est donc trigonalisable dans $\mathcal M_n(\mathbb C)$. Ainsi, pour toute matrice $M\in\mathcal M_n(\mathbb C)$, il existe une matrice triangulaire $T$ (dont la diagonale est constituée par les valeurs propres de $M$) et $P$ inversible telles que :
$$T=P^{-1}MP=\begin{bmatrix}\lambda_1&\times&\times\\0&\ddots&\times\\0&0&\lambda_n\end{bmatrix}$$

**Démonstration**
$\Longrightarrow$ Supposons l'endomorphisme $u$ trigonalisable. Il existe donc une base de $E$ dans laquelle la matrice de $u$ est de la forme :
$$\begin{bmatrix}\lambda_1&\times&\times\\0&\ddots&\times\\0&0&\lambda_n\end{bmatrix}$$
Son polynôme caractéristique est alors $\prod_{i=1}^n(X-\lambda_i)$, il est scindé.

$\Longleftarrow$ Raisonnons par récurrence sur la dimension de $E$.
- **Initialisation** – Le résultat est vrai en dimension 1 puisque toute matrice représentative de $u$ est triangulaire supérieure.
- **Hérédité** – Supposons le résultat établi au rang $n-1$, montrons qu'il est encore vrai au rang $n$. Le polynôme caractéristique de $u$ étant scindé et de degré $n\geqslant1$, il admet au moins une racine $\lambda$. En notant $e_1$ un vecteur propre associé, que l'on complète en une base $\mathcal B=(e_1,\dots,e_n)$ de $E$, la matrice de $u$ dans cette base est de la forme :
$$M=\begin{bmatrix}\lambda&\star\\0&M'\end{bmatrix}\text{ où }M'\in\mathcal M_{n-1}(\mathbb K)$$
  $\chi_M=(X-\lambda)\chi_{M'}$. $\chi_{M'}$ étant scindé, par hypothèse de récurrence, la matrice $M'$ est trigonalisable. On peut alors écrire $T=P'^{-1}M'P'$ avec $P'\in GL_{n-1}(\mathbb K)$. Considérons alors la matrice :
$$P=\begin{bmatrix}1&0\\0&P'\end{bmatrix}\in GL_n(\mathbb K)$$
  En effectuant un produit par blocs, il vient :
$$P^{-1}MP=\begin{bmatrix}1&0\\0&P'^{-1}\end{bmatrix}\begin{bmatrix}\lambda&\star\\0&M'\end{bmatrix}\begin{bmatrix}1&0\\0&P'\end{bmatrix}=\begin{bmatrix}\lambda&\bullet\\0&P'^{-1}MP'\end{bmatrix}=\begin{bmatrix}\lambda&\bullet\\0&T\end{bmatrix}$$
  Cette dernière matrice est bien triangulaire, ce qui achève la démonstration par récurrence. ∎

## L4 p. 10
**Proposition 6.28**
La trace d'un endomorphisme est la somme de ses valeurs propres (complexes) comptées avec leur multiplicité, et le déterminant leur produit.

On rappelle que pour toute matrice $M\in\mathcal M_n(\mathbb K)$ :
$$\chi_M=X^n-\mathrm{Tr}(M)X^{n-1}+\cdots+(-1)^n\det(M)$$
Il suffit de développer le polynôme caractéristique et d'identifier :
$$\chi_M=(X-\lambda_1)\times\cdots\times(X-\lambda_n)=X^n-\underbrace{(\lambda_1+\cdots+\lambda_n)}_{=\mathrm{Tr}(M)}X^{n-1}+\cdots+(-1)^n\underbrace{\lambda_1\times\cdots\times\lambda_n}_{=\det(M)}$$
La trigonalisabilité de $M\in\mathcal M_n(\mathbb C)$ nous assure également que pour tout $k\in\mathbb N$, $\mathrm{Tr}(M^k)=\sum_{i=1}^n\lambda_i^k=\sum_{\lambda\in\mathrm{Sp}_{\mathbb C}(M)}m(\lambda)\lambda^k$.

### 2 – Trigonalisation effective dans le cas où $n=2$

On suppose $\chi_u$ scindé avec $u\in\mathcal L(E)$ et $\dim E=2$. On écrit alors $\chi_u=(X-\lambda_1)(X-\lambda_2)$.

1. Si $\lambda_1\neq\lambda_2$, comme $\chi_u$ est scindé à racines simples, $u$ est diagonalisable. Dans une certaine base,
$$\mathrm{Mat}(u)=\begin{bmatrix}\lambda_1&0\\0&\lambda_2\end{bmatrix}$$
2. Si $\lambda_1=\lambda_2=\lambda$, $u$ est-elle diagonalisable ? Si c'est le cas,
$$M=PDP^{-1}=P\begin{bmatrix}\lambda&0\\0&\lambda\end{bmatrix}P^{-1}=\lambda I_2$$
   Et $u$ vaut alors $\lambda\mathrm{id}_E$.
   Sinon, $\dim E_\lambda=1$. Soit $e_1\in E_\lambda$, $e_1\neq0_E$ et on complète la famille libre $(e_1)$ en une base $(e_1,e_2)$ de $E$. Dans cette base,
$$\mathrm{Mat}(u)=\begin{bmatrix}\lambda&\times\\0&\lambda\end{bmatrix}$$
   On peut toujours choisir $e_2$ de sorte que $\mathrm{Mat}(u)=\begin{bmatrix}\lambda&1\\0&\lambda\end{bmatrix}$.

### 3 – Trigonalisation effective dans le cas où $n=3$

On suppose $\chi_u$ scindé avec $u\in\mathcal L(E)$ et $\dim E=3$. On écrit $\chi_u$ sous la forme $\chi_u=(X-\lambda_1)(X-\lambda_2)(X-\lambda_3)$.

1. Si les $\lambda_i$ sont distincts, $\chi_u$ étant scindé à racines simples, $u$ est diagonalisable. Dans une certaine base,
$$\mathrm{Mat}(u)=\begin{bmatrix}\lambda_1&0&0\\0&\lambda_2&0\\0&0&\lambda_3\end{bmatrix}$$
2. Si $\lambda_1$ est racine simple et si $\lambda_2=\lambda_3$, deux possibilités :
   - soit $\dim E_{\lambda_2}=2$ et $u$ est diagonalisable.
   - soit $\dim E_{\lambda_2}=1$ et alors, $u$ n'est pas diagonalisable. On choisit alors $e_1\in E_{\lambda_1}$ et $e_2\in E_{\lambda_2}$ non nuls que l'on complète en une base $(e_1,e_2,e_3)$ de $E$. Dans cette base,
$$\mathrm{Mat}(u)=\begin{bmatrix}\lambda_1&0&\times\\0&\lambda_2&\times\\0&0&\lambda_2\end{bmatrix}$$

## L4 p. 11
On essaie souvent de choisir $(e_1,e_2,e_3)$ de sorte que $\mathrm{Mat}(u)=\begin{bmatrix}\lambda_1&0&0\\0&\lambda_2&1\\0&0&\lambda_2\end{bmatrix}$.

3. $\lambda$ est racine triple. Là aussi, plusieurs possibilités :
   - si $\dim E_\lambda=3$ alors $u$ est diagonalisable. $u=\lambda\mathrm{id}_E$.
   - si $\dim E_\lambda=2$ et alors on complète une base $(e_1,e_2)$ de $E_\lambda$ en une base $(e_1,e_2,e_3)$ de $E$. Dans cette base,
$$\mathrm{Mat}(u)=\begin{bmatrix}\lambda_1&0&\times\\0&\lambda_2&\times\\0&0&\lambda_2\end{bmatrix}$$
   - si $\dim E_\lambda=1$, la question est plus délicate et sera abordée en fin de chapitre.

**Exercice 6**
Réduire la matrice $M=\begin{bmatrix}8&-1&2\\7&0&2\\-18&3&-4\end{bmatrix}$.

## IV | Endomorphismes nilpotents

Dans cette partie, $E$ désigne toujours un $\mathbb K$-espace vectoriel de dimension finie $n$.

**Définition 6.29 : Endomorphisme nilpotent**
Un endomorphisme $u$ de $E$ est dit nilpotent s'il existe $k\in\mathbb N$ tel que $u^k=0_{\mathcal L(E)}$.
On appelle alors indice de nilpotence de $u$ le plus petit de ces entiers $p$.

Si l'on note $p\in\mathbb N^*$ l'indice de nilpotence d'un endomorphisme nilpotent $u$, $u^p=0_{\mathcal L(E)}$ et $u^{p-1}\neq0_{\mathcal L(E)}$.
On définit de façon analogue la propriété de nilpotence d'une matrice.

**Exemple**
La matrice $\begin{bmatrix}3&-3&-1\\2&-2&-2\\-1&1&-1\end{bmatrix}$ est nilpotente. Quel est son indice de nilpotence ?

**Proposition 6.30**
L'indice de nilpotence d'un endomorphisme nilpotent est inférieur ou égal à $\dim(E)$.

**Démonstration**
Soit $p$ l'indice de nilpotence d'un endomorphisme nilpotent $u$. Comme $u^{p-1}\neq0_{\mathcal L(E)}$, il existe $x\in E$ tel que $u^{p-1}(x)\neq0_E$. Montrons alors que la famille $(x,u(x),\dots,u^{p-1}(x))$ est libre.
Soit, pour cela, $(\lambda_0,\dots,\lambda_{p-1})\in\mathbb K^p$ tel que $\lambda_0x+\lambda_1u(x)+\cdots+\lambda_{p-2}u^{p-2}(x)+\lambda_{p-1}u^{p-1}(x)=0_E$.
On applique successivement $u,u^2,\dots,u^{p-1}$ de telle sorte que, par nilpotence,
$$\begin{aligned}\lambda_0x+\lambda_1u(x)+\cdots+\lambda_{p-2}u^{p-2}(x)+\lambda_{p-1}u^{p-1}(x)&=0_E\\\lambda_0u(x)+\lambda_1u^2(x)+\cdots+\lambda_{p-2}u^{p-1}(x)&=0_E\\&\ \vdots\\\lambda_0u^{p-2}(x)+\lambda_1u^{p-1}(x)&=0_E\\\lambda_0u^{p-1}(x)&=0_E\end{aligned}$$
Comme $u^{p-1}(x)\neq0_E$, on trouve $\lambda_0=0$ puis, en remontant, on a successivement $\lambda_0=\lambda_1=\cdots=\lambda_{p-1}=0$.
Nous avons une famille libre de $p$ vecteurs. Nécessairement, $p\leqslant\dim(E)$. ∎

## L4 p. 12
Ce résultat appelle plusieurs remarques. D'une part, on a obligatoirement $u^n=0_{\mathcal L(E)}$ puisque $p\leqslant n$. D'autre part, si l'indice de nilpotence est maximal, c'est-à-dire s'il est égal à $n$ alors la famille de vecteurs introduite dans la preuve est une base de $E$. On peut alors écrire la matrice de $u$ dans la base $(u^{n-1}(x),u^{n-2}(x),\dots,u(x),x)$ :
$$M=\begin{bmatrix}0&1&0&\cdots&0\\0&\ddots&\ddots&\ddots&\vdots\\\vdots&\ddots&\ddots&\ddots&0\\\vdots&&\ddots&\ddots&1\\0&\cdots&\cdots&0&0\end{bmatrix}$$
Cette matrice est triangulaire supérieure et elle n'est clairement pas diagonalisable. Nous allons montrer plus généralement que 0 est la seule valeur propre complexe d'un endomorphisme nilpotent.

**Proposition 6.31**
Un endomorphisme est nilpotent si, et seulement s'il est trigonalisable et si 0 est sa seule valeur propre.

**Démonstration**
Démontrons ce résultat par une approche matricielle.
- $\Longrightarrow$ Supposons la matrice $M$ nilpotente. Quitte à travailler dans $\mathbb C$, soit $\lambda$ une valeur propre de $M$ et $X$ un vecteur propre associé. $MX=\lambda X$ et une récurrence simple donne $M^nX=\lambda^nX=0$. Comme $X\neq0$, il vient $\lambda=0$. La seule valeur propre complexe de $M$ est 0. $\chi_M=X^n$ est scindé sur $\mathbb R$ comme sur $\mathbb C$, la matrice est trigonalisable.
- $\Longleftarrow$ Si $M$ est trigonalisable et de valeurs propres toutes nulles, alors $M$ est semblable à $T=\begin{bmatrix}0&\times&\times\\\vdots&\ddots&\times\\0&\cdots&0\end{bmatrix}$. Or $T^n=0$ (via l'endomorphisme de $\mathbb K^n$ canoniquement associé). Il s'ensuit que $M^n=0$. ∎

**Exercice 7**
Trigonaliser la matrice $M=\begin{bmatrix}-2&2&3\\-2&1&2\\-3&2&4\end{bmatrix}$.

## V | Applications classiques de la réduction

### A – Calcul de puissances

Soient $A\in\mathcal M_n(\mathbb K)$ et $p\in\mathbb N^*$. On cherche à calculer $A^p$ par réduction de $A$.

1. Si $A$ est diagonalisable alors il existe $P\in GL_n(\mathbb K)$ tel que :
$$D=P^{-1}AP\text{ avec }D=\begin{bmatrix}\lambda_1&0&0\\0&\ddots&0\\0&0&\lambda_n\end{bmatrix}\text{ où }P\text{ est constituée de vecteurs propres de }A.$$
   Par récurrence, $A^p=(PDP^{-1})^p=PD^pP^{-1}$ avec $D^p=\mathrm{diag}(\lambda_1^p,\dots,\lambda_n^p)$.
2. Si $A$ est trigonalisable alors il existe $P\in GL_n(\mathbb K)$ tel que :
$$T=P^{-1}AP\text{ avec }T=\begin{bmatrix}\lambda_1&\times&\times\\0&\ddots&\times\\0&0&\lambda_n\end{bmatrix}$$
   Donc $A^p=(PTP^{-1})^p=PT^pP^{-1}$. Le calcul de $T^p$ est cependant plus délicat que dans le cas précédent.
$$T=\begin{bmatrix}\lambda_1&\times&\times\\0&\ddots&\times\\0&0&\lambda_n\end{bmatrix}=D+N\text{ avec }D=\begin{bmatrix}\lambda_1&0&0\\0&\ddots&0\\0&0&\lambda_n\end{bmatrix}\text{ et }N=\begin{bmatrix}0&\times&\times\\0&\ddots&\times\\0&0&0\end{bmatrix}$$

## L5 p. 7
Maths en PT*                                                                              Année 2026 - 2027



Point méthode : Pour diagonaliser une matrice, on peut :

      1. Calculer et factoriser le polynôme caractéristique χA (X) :
         si χA (X) n’est pas scindé : A n’est pas diagonalisable ;

      2. Si χA (X) est scindé à racines simples : A est diagonalisable ;
         on cherche un vecteur propre associé à chaque valeur propre λ en résolvant AX = λX ;
         on forme ainsi la matrice P avec une base de vecteurs propres ; $D = P^{-1}AP$ est diagonale
         de coefficients diagonaux les valeurs propres associées aux colonnes de P respectivement ;

      3. Si χA (X) est scindé et il existe λ ∈ Sp(A) tel que dim(Eλ (A)) = n − rg(λIn − A) ̸= mλ :
         A n’est pas diagonalisable ;

      4. Si χA (X) est scindé et ∀λ ∈ Sp(A), dim(Eλ (A)) = n − rg(λIn − A) = mλ :
         A est diagonalisable ; on cherche une base de chaque Eλ (A) en résolvant AX = λX ;
         comme en 2., on forme P par concaténation des bases des Eλ (A), λ ∈ Sp(A) ; on conclut.

      5. Si $A = PDP^{-1}$, avec $D = diag(\lambda_1, \ldots, \lambda_n)$, alors $\forall k \in \mathbb{N}$, $A^k = PD^kP^{-1}$,
         avec $D^k = diag(\lambda_1^k, \ldots, \lambda_n^k)$ ; ainsi $A^k$ est diagonalisable dans la même base que $A$.




2.2    Trigonalisation d’un endomorphisme



Définition 6. (endomorphisme trigonalisable)

      On dit que f est trigonalisable ssi il existe une base B de E telle que MatB (f ) est triangulaire.




Théorème 6. (condition nécessaire et suffisante de trigonalisabilité)

      f est trigonalisable ssi son polynôme caractéristique χf (X) est scindé.

      En particulier, si E est un C-e.v. alors f ∈ L (E) est trigonalisable.




Propriété 3. (des endomorphismes trigonalisables)

      Si f ∈ L (E) est trigonalisable alors f admet n valeurs propres λ1 , . . . , λn comptées avec

      multiplicité et on a :   tr(f ) = λ1 + · · · + λn et det(f ) = λ1 × · · · × λn .



Lycée Jean Perrin                                 Page 7/8                                           Marseille

## L5 p. 8
Remarque : Si $\mathcal{B} = (e_1, \cdots, e_n)$ est une base de trigonalisation de $f$ et $T = Mat_{\mathcal{B}}(f)$ alors les coefficients diagonaux de $T$ sont les valeurs propres de $f$ comptées avec multiplicité.

Exercice 9. Soit $E$ de dimension finie et $f \in \mathcal{L}(E)$ nilpotent non nul.
Montrer que l'unique valeur propre de $f$ (dans $\mathbb{C}$) est 0. En déduire $tr(f)$ et $\det(f)$.

Définition 7. (matrice carrée trigonalisable) Soit $A \in M_n(\mathbb{K})$.

$A$ est trigonalisable dans $\mathbb{K}$ ssi $A$ est semblable à une matrice triangulaire de $M_n(\mathbb{K})$ :
il existe $P \in M_n(\mathbb{K})$ inversible et $T \in M_n(\mathbb{K})$ triangulaire telles que $A = PTP^{-1}$.

Remarque : $A$ est trigonalisable ssi $f \in \mathcal{L}(\mathbb{K}^n)$ canoniquement associé à $A$ est trigonalisable. Les résultats concernant la trigonalisabilité de $f$ s'appliquent naturellement à $A$. En particulier, toute matrice $A \in M_n(\mathbb{C})$ est trigonalisable dans $\mathbb{C}$ : $\exists(\lambda_1, \ldots, \lambda_n) \in \mathbb{C}^n$,
$$\chi_A(X) = (X-\lambda_1)\cdots(X-\lambda_n),\ tr(A) = \lambda_1 + \cdots + \lambda_n \text{ et } \det(A) = \lambda_1 \times \cdots \times \lambda_n.$$

Exercice 10. Les matrices suivantes sont-elles trigonalisables dans $\mathbb{R}$ ? Si oui, les trigonaliser.
$$M = \begin{pmatrix}1&1\\-1&3\end{pmatrix}, \quad N = \begin{pmatrix}0&1\\-1&0\end{pmatrix}, \quad K = \begin{pmatrix}0&0&1\\2&1&0\\0&0&1\end{pmatrix}, \quad L = \begin{pmatrix}1&4&-2\\0&6&-3\\-1&4&0\end{pmatrix}.$$

## L7 p. 10
En particulier, $AX$ et $AY$ appartiennent à $\mathrm{Vect}(X,Y)$, donc le sous-espace (réel) $\mathrm{Vect}(X,Y)$ est stable par $A$. Or $X$ ou $Y$ n’est pas nul, donc $\mathrm{Vect}(X,Y)$ est de dimension 1 ou 2. □

Exemple 10.
Soit $f$ un endomorphisme de $E$. Si $E$ est de dimension $n$ et si le polynôme caractéristique $\chi_f(X)\in\mathbb{K}[X]$ admet $n$ racines distinctes dans $\mathbb{K}$, alors il existe une base de $E$ formée de vecteurs propres de $f$.

Démonstration. Soient $\lambda_1,\dots,\lambda_n\in\mathbb{K}$ les $n$ racines distinctes de $\chi_f(X)$. Ce sont aussi $n$ valeurs propres de $f$. Soient $v_1,\dots,v_n$ des vecteurs propres associés. Par le corollaire 1, la famille $(v_1,\dots,v_n)$ est une famille libre de $E$. C’est donc une famille libre à $n$ éléments dans un espace vectoriel de dimension $n$ : cela implique que $(v_1,\dots,v_n)$ est une base de $E$. □

Mini-exercices.
1. Calculer le polynôme caractéristique d’une matrice triangulaire.
2. Trouver une application linéaire $f:\mathbb{R}^2\to\mathbb{R}^2$ qui n’admet aucune valeur propre réelle. Montrer que les valeurs propres complexes d’un tel endomorphisme $f$ seront toujours conjuguées.
3. Calculer le polynôme caractéristique de $A=\begin{pmatrix}-1&\alpha+1&0\\1&\alpha&1\\3&-\alpha-1&2\end{pmatrix}$ en fonction de $\alpha\in\mathbb{R}$. Montrer que $-1$ est valeur propre et en déduire les autres valeurs propres. Quelle est la multiplicité de chaque valeur propre ? Trouver un vecteur propre pour chaque valeur propre.
4. Soit $E$ un $\mathbb{C}$-espace vectoriel de dimension $n$. Soit $f:E\to E$ un endomorphisme tel que $f^n$ soit l’application nulle (c’est-à-dire, pour tout $x\in E$, $f\circ f\circ\cdots\circ f(x)=0$). Si $\lambda$ est une valeur propre de $f$, que peut valoir $\lambda$ ? En déduire le polynôme caractéristique de $f$.

3. Diagonalisation
Dans le chapitre « Valeurs propres, vecteurs propres », nous avions énoncé un critère qui permet de diagonaliser certaines matrices. Ici nous allons énoncer un critère plus fort : nous trouvons des conditions qui sont exactement équivalentes à ce qu’une matrice soit diagonalisable.

3.1. Endomorphisme diagonalisable

Définition 6.
On dit qu’un endomorphisme $f:E\to E$ est diagonalisable s’il existe une base de $E$ formée de vecteurs propres de $f$.

Rappelons que :
Définition 7.
Soit $A$ une matrice de $M_n(\mathbb{K})$. On dit que $A$ est diagonalisable sur $\mathbb{K}$ s’il existe une matrice $P\in M_n(\mathbb{K})$ inversible telle que $P^{-1}AP$ soit diagonale.

Bien sûr, les deux définitions sont cohérentes :
Proposition 5.
Si $A$ est la matrice de $f$ dans une base $\mathcal{B}$ quelconque alors :

## L8 p. 6
## Trigonalisation

Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension $n\geqslant 1$ et $u$ un endomorphisme de $E$.

### Endomorphisme trigonalisable

**Définition :** L'endomorphisme $u$ est dit **trigonalisable** s'il existe une base de $E$ dans laquelle sa matrice est triangulaire (supérieure ou inférieure).

**Commentaires** ▷ **Trigonaliser** l'endomorphisme $u$ revient à déterminer une **base de trigonalisation** de $u$, c'est-à-dire une base $\mathcal{B}=(e_1,\dots,e_n)$ de $E$ vérifiant :
$$\forall k\in[\![1,n]\!],\quad u(e_k)\in\mathrm{Vect}(e_1,\dots,e_k)\ ;\qquad\text{(sup)}$$
ou vérifiant
$$\forall k\in[\![1,n]\!],\quad u(e_k)\in\mathrm{Vect}(e_k,\dots,e_n).\qquad\text{(inf)}$$
Dans le premier cas, la matrice $\mathrm{Mat}_{\mathcal{B}}(u)$ est triangulaire supérieure ; elle est triangulaire inférieure dans le second cas.
▷ Tout endomorphisme diagonalisable est trigonalisable, mais la réciproque est fausse. Pour savoir si un endomorphisme est ou non trigonalisable, on utilisera le théorème suivant.

**Théorème 3.17** — Les propositions suivantes sont équivalentes :
(i) $u$ est trigonalisable ;
(ii) le polynôme caractéristique de $u$ est scindé sur $\mathbb{K}$.

**Corollaire 3.18** — Tout endomorphisme d'un $\mathbb{C}$-espace vectoriel de dimension finie est trigonalisable.

**Corollaire 3.19** — On suppose que $\chi_u$ est scindé sur $\mathbb{K}$, c'est-à-dire $\chi_u(X)=\prod_{i=1}^{p}(X-\lambda_i)^{n_i}$. On a alors :
$$\boxed{\mathrm{Tr}(u)=\sum_{i=1}^{p}n_i\lambda_i\qquad\text{et}\qquad\det(u)=\prod_{i=1}^{p}\lambda_i^{n_i}}$$

### Matrice trigonalisable

Soit $A\in\mathcal{M}_n(\mathbb{K})$, $n\geqslant 1$.

**Définition :** La matrice $A$ est dite **trigonalisable** s'il existe une matrice inversible $P\in\mathrm{GL}_n(\mathbb{K})$ telle que la matrice $P^{-1}AP$ soit triangulaire.

**Commentaires** ▷ Une matrice $A$ est trigonalisable si et seulement si $A$ est semblable à une matrice triangulaire.
▷ Une matrice réelle $A$ est trigonalisable sur $\mathbb{R}$ (resp. sur $\mathbb{C}$) si la matrice $P$ est réelle (resp. complexe).

## L8 p. 7
**Théorème 3.20** — Les propositions suivantes sont équivalentes :
(i) $A$ est trigonalisable ;
(ii) le polynôme caractéristique de $A$ est scindé sur $\mathbb{K}$ ;
(iii) l'endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A$ est trigonalisable ;
(iv) tout endomorphisme d'un $\mathbb{K}$-espace vectoriel de dimension $n$ dont la matrice dans une base est $A$, est trigonalisable.

**Corollaire 3.21** — Toute matrice de $\mathcal{M}_n(\mathbb{C})$ est trigonalisable.

**Corollaire 3.22** — Si on suppose que $\chi_A(X)=\prod_{i=1}^{p}(X-\lambda_i)^{n_i}$, on a alors :
$$\boxed{\mathrm{Tr}(A)=\sum_{i=1}^{p}n_i\lambda_i\qquad\text{et}\qquad\det(A)=\prod_{i=1}^{p}\lambda_i^{n_i}}$$

## L8 p. 13
en effet toutes les colonnes sont proportionnelles.
D'après le théorème du rang, on a : $\dim E_{-1}(A)=3-1=2$.
▷ Le **théorème 3.14** nous permet d'affirmer que la matrice $A$ est diagonalisable.
▷ *Recherche d'une base de $E_{-1}(A)$.* On a :
$$X=\begin{pmatrix}x\\y\\z\end{pmatrix}\in E_{-1}(A)\iff(A+I_3)X=0\iff 3x+y+2z=0.$$
Les matrices $X_1$ et $X_2$ définies par
$$X_1=\begin{pmatrix}1\\-3\\0\end{pmatrix}\quad\text{et}\quad X_2=\begin{pmatrix}0\\2\\-1\end{pmatrix}$$
appartiennent à $E_{-1}(A)$ et sont linéairement indépendantes : $(X_1,X_2)$ est une base de $E_{-1}(A)$.
▷ *Recherche d'une base de $E_1(A)$.* On a :
$$X=\begin{pmatrix}x\\y\\z\end{pmatrix}\in E_1(A)\iff(A-I_3)X=0\iff\begin{cases}2x+y+2z=0\\6x+y+4z=0\\-6x-2y-5z=0\end{cases}$$
$$\overset{L_3\leftarrow L_3+L_2}{\iff}\begin{cases}2x+y+2z=0\\6x+y+4z=0\\y+z=0\end{cases}\iff\begin{cases}2x+z=0\\y+z=0\end{cases}.$$
Le vecteur $X_3=\begin{pmatrix}1\\2\\-2\end{pmatrix}$ dirige la droite $E_1(A)$.
▷ Soit $P=\begin{pmatrix}1&0&1\\-3&2&2\\0&-1&-2\end{pmatrix}$, on sait que $P$ est inversible et vérifie : $P^{-1}AP=\mathrm{diag}(-1,-1,1)$.

## Comment prouver qu'une matrice $A\in\mathcal{M}_n(\mathbb{K})$ est trigonalisable

**Méthode 3.7** — On applique le **théorème 3.20**, pour cela :
▶ on calcule le polynôme caractéristique de $A$ ;
▶ on vérifie qu'il est scindé sur $\mathbb{K}$.

**Mise en œuvre : exercice 3.13** et **exercice 3.28**.

**Exemple 3.8** – Soit $a\in\mathbb{R}$ et $A=\begin{pmatrix}3&a\\2&1\end{pmatrix}$. Déterminer la valeur de $a$ telle que $A$ soit uniquement trigonalisable sur $\mathbb{R}$, non diagonalisable (sur $\mathbb{R}$ et sur $\mathbb{C}$).
On a $\chi_A(X)=X^2-4X+3-2a=(X-2)^2-(1+2a)$. Plusieurs cas se présentent suivant les valeurs de $1+2a$.

## L8 p. 14
(i) Si $1+2a>0$, $\chi_A$ est scindé simple sur $\mathbb{R}$ et $A$ est diagonalisable sur $\mathbb{R}$ (**théorème 3.15**).
(ii) Si $1+2a<0$, $\chi_A$ n'est pas scindé sur $\mathbb{R}$ donc $A$ n'est pas trigonalisable sur $\mathbb{R}$. Cependant puisque $\chi_A$ est scindé simple sur $\mathbb{C}$, $A$ est diagonalisable sur $\mathbb{C}$.
(iii) Si $1+2a=0$, $\chi_A$ est scindé sur $\mathbb{R}$ et $2$ est l'unique valeur propre de $A$. Si $A$ était diagonalisable, il existerait une matrice inversible $P$ telle que :
$$P^{-1}AP=2I_2\iff A=2I_2.$$
Puisque $A$ est différente de $2I_2$, la matrice $A$ n'est pas diagonalisable. Puisque $\chi_A$ est scindé sur $\mathbb{R}$, elle est trigonalisable sur $\mathbb{R}$.
Finalement, $A$ est trigonalisable, non diagonalisable si et seulement si $a=-1/2$.

## Comment trigonaliser une matrice $A\in\mathcal{M}_3(\mathbb{K})$ sachant que son polynôme caractéristique est $\chi_A(X)=(X-\lambda)^2(X-\beta)$, $\lambda\neq\beta$

**Méthode 3.8** — On suppose que $E_\lambda(A)$ est de dimension 1 ($A$ n'est pas diagonalisable).
▶ On détermine une base de $E_\lambda(A)$, ce qui revient à déterminer un vecteur propre $X_1$ associé à $\lambda$.
▶ On détermine une base de $E_\beta(A)$, ce qui revient à déterminer un vecteur propre $X_2$ associé à $\beta$.
▶ On choisit un vecteur $X_3$ de sorte que la famille $(X_1,X_2,X_3)$ soit libre.
▶ On introduit $P$ la matrice ayant pour colonnes $X_1$, $X_2$ et $X_3$. On sait que la matrice $P$ est inversible et qu'il existe $(a,b)\in\mathbb{K}^2$ tel que :
$$P^{-1}AP=\begin{pmatrix}\lambda&0&a\\0&\beta&b\\0&0&\lambda\end{pmatrix}=T.$$
▶ Pour déterminer les scalaires $a$ et $b$, on utilise l'égalité $AP=PT$ et plus particulièrement la relation obtenue en égalant les troisièmes colonnes de ces matrices :
$$AX_3=P\begin{pmatrix}a\\b\\\lambda\end{pmatrix}=aX_1+bX_2+\lambda X_3.$$

**Mise en œuvre : exercice 3.13** et **exercice 3.28**.

**Exemple 3.9** – Trigonaliser la matrice $A=\begin{pmatrix}0&1&1\\1&2&-1\\-1&1&2\end{pmatrix}$
▷ On a montré (voir **exemple 3.6**) que $\chi_A(X)=(X-2)(X-1)^2$ et que $A$ n'était pas diagonalisable mais trigonalisable puisque $\chi_A$ est scindé sur $\mathbb{R}$.

## L8 p. 15
▷ *Recherche d'une base de $E_1(A)$.* On a :
$$X=\begin{pmatrix}x\\y\\z\end{pmatrix}\in E_1(A)\iff(A-I_3)X=0\iff\begin{pmatrix}-1&1&1\\1&1&-1\\-1&1&1\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=0$$
$$\iff\begin{cases}-x+y+z=0\\x+y-z=0\end{cases}\overset{L_2\leftarrow L_2+L_1}{\iff}\begin{cases}y=0\\x=z\end{cases}.$$
Le vecteur $X_1=\begin{pmatrix}1\\0\\1\end{pmatrix}$ forme une base de $E_1(A)$.
▷ *Recherche d'une base de $E_2(A)$.* On remarque que (voir calcul de $\chi_A$) :
$$A\begin{pmatrix}1\\1\\1\end{pmatrix}=\begin{pmatrix}2\\2\\2\end{pmatrix}=2\begin{pmatrix}1\\1\\1\end{pmatrix};$$
ainsi en posant $X_2=\begin{pmatrix}1\\1\\1\end{pmatrix}$ on détermine une base de $E_2(A)$.
▷ Pour simplifier les calculs, on choisit $X_3$ parmi les vecteurs de la base canonique ; par exemple posons $X_3=\begin{pmatrix}1\\0\\0\end{pmatrix}$. Soit alors $P=\begin{pmatrix}1&1&1\\0&1&0\\1&1&0\end{pmatrix}$. Puisque $\det(P)=-1\neq 0$, $P$ est une matrice inversible et il existe $(a,b)\in\mathbb{R}^2$ tel que :
$$P^{-1}AP=T=\begin{pmatrix}1&0&a\\0&2&b\\0&0&1\end{pmatrix}\iff AP=PT.$$
En particulier, on a :
$$AX_3=P\begin{pmatrix}a\\b\\1\end{pmatrix}\iff\begin{pmatrix}0\\1\\-1\end{pmatrix}=\begin{pmatrix}a+b+1\\b\\a+b\end{pmatrix}.$$
On en déduit que $b=1$ et $a=-2$ et par conséquent :
$$P^{-1}AP=\begin{pmatrix}1&0&-2\\0&2&1\\0&0&1\end{pmatrix}.$$

## L9 p. 3
**Endomorphismes nilpotents.** Un endomorphisme nilpotent $u$ n'admet que $0$ pour valeur propre. En effet, si $\lambda$ est une valeur propre de $u$ et $x$ un vecteur propre associé, on a $u(x) = \lambda x$, et par une récurrence immédiate : $\forall k \in \mathbb{N}\ \ u^k(x) = \lambda^k x$.
En prenant $k$ tel que $u^k = 0$, cela donne $\lambda^k = 0$ puisque $x \neq 0$, donc $\lambda = 0$.
Réciproquement, si $E \neq \{0\}$, $0$ est valeur propre de $u$ puisqu'un endomorphisme nilpotent est alors non injectif.

**Ex. 2.** Soit $E = \mathcal{C}^\infty(\mathbb{R}, \mathbb{K})$, avec $\mathbb{K} = \mathbb{R}$ ou $\mathbb{K} = \mathbb{C}$. Déterminons les valeurs propres et les sous-espaces propres de la dérivation $D \in \mathcal{L}(E)$.
Un scalaire $\lambda$ est valeur propre de $D$ si, et seulement si, l'équation $f' = \lambda f$ a une solution non nulle dans $E$. Or les solutions de l'équation différentielle $y' = \lambda y$ sont les éléments de la droite vectorielle engendrée par la fonction non nulle $e_\lambda : t \mapsto \exp(\lambda t)$.
En conclusion, tout $\lambda \in \mathbb{K}$ est valeur propre de $D$ et $E_\lambda(D) = \mathrm{Vect}(e_\lambda)$.

**Ex. 3.** Soit $E = \mathbb{K}^{\mathbb{N}}$. Déterminons les éléments propres de $T \in \mathcal{L}(E)$ défini par :
$$T\big((u_n)_{n\in\mathbb{N}}\big) = (v_n)_{n\in\mathbb{N}} \quad\text{avec}\quad \forall n \in \mathbb{N}\ \ v_n = u_{n+1}.$$
Un scalaire $\lambda$ est valeur propre de $T$ si, et seulement si, l'équation $T(u) = \lambda u$ a une solution non nulle dans $E$. Or $T(u) = \lambda u$ équivaut à :
$$\forall n \in \mathbb{N}\quad u_{n+1} = \lambda u_n,$$
donc $E_\lambda(T)$ est l'ensemble des suites géométriques de raison $\lambda$.
En conclusion, tout $\lambda \in \mathbb{K}$ est valeur propre de $T$, le sous-espace propre associé étant la droite vectorielle engendrée par la suite géométrique $(\lambda^n)_{n\in\mathbb{N}}$.
Rappelons que, pour $\lambda = 0$, on a $(\lambda^n)_{n\in\mathbb{N}} = (\delta_{0,n})_{n\in\mathbb{N}} = (1, 0, 0, \ldots)$.

**Ex. 4.** Soit $E = \mathbb{K}[X]$ et $u \in \mathcal{L}(E)$ défini par $u(P) = XP$.
Un scalaire $\lambda$ est valeur propre de $u$ si, et seulement si, l'équation $XP = \lambda P$ a une solution non nulle dans $E$.
Or, pour $P \neq 0$, on a :
$$\deg(XP) = 1 + \deg(P) \in \mathbb{N} \quad\text{et}\quad \deg(\lambda P) = \begin{cases} \deg(P) & \text{si } \lambda \neq 0 \\ -\infty & \text{si } \lambda = 0, \end{cases}$$
ce qui rend l'égalité $XP = \lambda P$ impossible puisque $\deg(\lambda P) < \deg(XP)$.
En conclusion, $u$ n'a pas de valeur propre.

### 2 Propriétés

**Proposition 1**
Si deux endomorphismes commutent, les sous-espaces propres de l'un sont stables par l'autre. (Démonstration page 123)

Le résultat suivant est immédiat par définition d'un sous-espace propre.

## L9 p. 17
**Ex. 22.** La diagonale d'une matrice triangulaire constitue une liste de ses valeurs propres, comptées avec leur ordre de multiplicité.

- Bien sûr, la liste $(\mu_1, \ldots, \mu_s)$ est formée des $\lambda_1, \ldots, \lambda_p$ répétés autant de fois que leur multiplicité, c'est-à-dire, à l'ordre près :
$$(\mu_1, \ldots, \mu_s) = (\underbrace{\lambda_1, \ldots, \lambda_1}_{m(\lambda_1)\text{ fois}}, \ldots\ldots, \underbrace{\lambda_p, \ldots, \lambda_p}_{m(\lambda_p)\text{ fois}}).$$
  On a donc :
$$s = m(\lambda_1) + \cdots + m(\lambda_p).$$
- Si $\chi_u$ est scindé, alors on a $s = n$ et :
$$\chi_u = \prod_{k=1}^{p}(X - \lambda_k)^{m(\lambda_k)} = \prod_{i=1}^{n}(X - \mu_i).$$

**Proposition 22**
Si $\chi_u = \prod_{i=1}^{n}(X - \mu_i)$ est scindé, alors :
$$\mathrm{tr}\,u = \sum_{i=1}^{n}\mu_i \quad\text{et}\quad \det u = \prod_{i=1}^{n}\mu_i.$$

**Démonstration.** C'est une conséquence des relations entre les coefficients et les racines d'un polynôme scindé, puisque :
$$\chi_u = X^n - (\mathrm{tr}\,u)\,X^{n-1} + \cdots + (-1)^n\det u.\quad □$$

**Autre formulation** Si $\mathrm{Sp}(u) = \{\lambda_1, \ldots, \lambda_p\}$, avec $\lambda_1, \ldots, \lambda_p$ distincts deux à deux :
$$\mathrm{tr}\,u = \sum_{i=1}^{p} m(\lambda_i)\lambda_i \quad\text{et}\quad \det u = \prod_{i=1}^{p}\lambda_i^{m(\lambda_i)}.$$

**Remarques**
- Tout endomorphisme d'un espace vectoriel complexe de dimension finie a un polynôme caractéristique scindé puisque tout polynôme non nul de $\mathbb{C}[X]$ est scindé.
- Il existe des endomorphismes d'espace vectoriel réel de dimension finie dont le polynôme caractéristique n'est pas scindé.
  Par exemple, la rotation d'angle $\theta \not\equiv 0\ [\pi]$ du plan euclidien $\mathbb{R}^2$, de matrice, dans la base canonique :
$$R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$$
  a pour polynôme caractéristique :
$$X^2 - 2X\cos\theta + 1.$$
  Il n'est donc pas scindé sur $\mathbb{R}$, puisque ses racines $e^{i\theta}$ et $e^{-i\theta}$ sont non réelles.

## L9 p. 20
**Corollaire 27**
Il y a équivalence entre :
- (i) la matrice $A$ est diagonalisable,
- (ii) $\displaystyle\bigoplus_{\lambda\in\mathrm{Sp}(A)} E_\lambda(A) = \mathbb{K}^n$,
- (iii) $\displaystyle\sum_{\lambda\in\mathrm{Sp}(A)} \dim E_\lambda(A) = n$. [Exo 3.15]

**Ex. 26.** Un projecteur $p$ de $E$ est diagonalisable.
- Si $p = 0$ ou $p = \mathrm{Id}_E$, c'est immédiat.
- Sinon, on sait que $\mathrm{Sp}(p) = \{0, 1\}$ et l'on a $E_0(p) \oplus E_1(p) = E$.

L'exemple 31 de la page suivante montre comment éviter de traiter les cas particuliers.

**Ex. 27.** Soit $u \in \mathcal{L}(E)$ admettant $\lambda$ pour unique valeur propre. Alors $u$ est diagonalisable si, et seulement si, le sous-espace propre associé à $\lambda$ est égal à $E$, c'est-à-dire si, et seulement si, $u = \lambda\,\mathrm{Id}_E$.
De même, lorsque $A \in \mathcal{M}_n(\mathbb{K})$ admet $\lambda$ pour unique valeur propre, elle est diagonalisable si, et seulement si, son endomorphisme canoniquement associé est égal à $\lambda\,\mathrm{Id}_{\mathbb{K}^n}$, c'est-à-dire si, et seulement si, $A = \lambda I_n$.

**Ex. 28.** En particulier un endomorphisme nilpotent (respectivement une matrice nilpotente) n'est diagonalisable que s'il (elle) est nul(le).

**Ex. 29.** De même, si $A \in \mathcal{M}_n(\mathbb{K})$ est triangulaire de termes diagonaux tous égaux à $\lambda$, alors son polynôme caractéristique est égal à $(X - \lambda)^n$. La matrice $A$ admet donc $\lambda$ pour unique valeur propre ; elle n'est par conséquent diagonalisable que si $A = \lambda I_n$.

**Remarque** Les sous-espaces propres étant en somme directe, la somme de leurs dimensions est majorée par la dimension de $E$.

**Point méthode** Pour montrer qu'un endomorphisme d'un espace vectoriel de dimension $n$, ou une matrice de taille $n$, est diagonalisable, il suffit de montrer que la somme des dimensions de ses sous-espaces propres est supérieure ou égale à $n$.

**Ex. 30.** Considérons la matrice complexe $A = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & k & 1 & 1 \\ 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 \end{pmatrix}$.
Notons $u$ l'endomorphisme de $\mathbb{C}^4$ associé à la matrice $A$ dans la base canonique $(e_1, e_2, e_3, e_4)$.
Par lecture de la matrice $A$, une base de l'image de $u$ est $(e_2, e_0)$, où $e_0 = e_1 + ke_2 + e_3 + e_4$.
Dans une base de $\mathbb{C}^4$ obtenue en complétant $(e_2, e_0)$, l'endomorphisme $u$ a pour matrice :
$$M = \left(\begin{array}{cc|c} 0 & 3 & * \\ 1 & k & \\ \hline \multicolumn{2}{c|}{0} & 0 \end{array}\right),$$
donc le polynôme caractéristique de $u$ est $X^2(X^2 - kX - 3)$.

## L9 p. 24
**Proposition 32** [Exo 3.16]
Soit $u \in \mathcal{L}(E)$ diagonalisable et $F$ un sous-espace vectoriel de $E$ stable par $u$. L'endomorphisme induit par $u$ sur $F$ est alors diagonalisable.

**Démonstration.** D'après le théorème 30, $u$ admet un polynôme annulateur $P$ scindé à racines simples. Il est clair que $P(u_F) = 0$, donc, d'après le même théorème, $u_F$ est diagonalisable. □

**Ex. 38.** Retrouvons que si la matrice $M = \begin{pmatrix} A & C \\ 0 & B \end{pmatrix}$ de l'exemple 37 de la page ci-contre est diagonalisable, alors $A$ et $B$ sont diagonalisables.
- La matrice $A \in \mathcal{M}_p(\mathbb{K})$ représente l'endomorphisme induit, sur le sous-espace vectoriel engendré par les $p$ premiers vecteurs de la base canonique, par l'endomorphisme canoniquement associé à $M$. Donc, par la proposition 32, elle est diagonalisable.
- Pour $B$, ce n'est pas aussi facile car elle n'est pas directement la matrice d'un endomorphisme induit. Mais on peut faire le même raisonnement que précédemment avec la transposée $M^T = \begin{pmatrix} A^T & 0 \\ C^T & B^T \end{pmatrix}$ pour montrer que $B^T$ est diagonalisable et utiliser le résultat de l'exemple 35 de la page ci-contre.

## IV Trigonalisation
Dans cette section, $u \in \mathcal{L}(E)$ où $E$ est supposé de dimension finie $n$, et $A \in \mathcal{M}_n(\mathbb{K})$.

### 1 Définitions

**Définition 8**
- L'endomorphisme $u$ est dit **trigonalisable** s'il existe une base de $E$ dans laquelle la matrice de $u$ est triangulaire supérieure.
  Une telle base s'appelle une **base de trigonalisation** de $u$.
- La matrice $A$ est dite **trigonalisable** si elle est semblable à une matrice triangulaire supérieure.

**Interprétation géométrique**
Dire que la matrice de $u$ dans une base $\mathcal{B} = (e_1, \ldots, e_n)$ est triangulaire supérieure revient à dire que, pour tout $i \in [\![0,n]\!]$, le sous-espace vectoriel $\mathrm{Vect}(e_1, \ldots, e_i)$ est stable par $u$.
Donc l'endomorphisme $u$ est trigonalisable si, et seulement s'il existe des sous-espaces vectoriels $F_0, \ldots, F_n$ de $E$, stables par $u$, tels que :
$$\forall i \in [\![0,n]\!]\ \ \dim F_i = i \quad\text{et}\quad \forall i \in [\![1,n]\!]\ \ F_{i-1} \subset F_i.$$

**Terminologie**
- **Trigonaliser** un endomorphisme $u$ signifie trouver une base dans laquelle la matrice de $u$ est triangulaire supérieure.
- **Trigonaliser** une matrice signifie trigonaliser son endomorphisme canoniquement associé, ce qui revient à trouver une matrice $T$ triangulaire supérieure et une matrice $P$ inversible telles que $A = PTP^{-1}$.

## L9 p. 25
**Ex. 39.** Supposons $\mathbb{K} = \mathbb{R}$ et $E$ euclidien. Soit $u$ un endomorphisme trigonalisable de $E$. Considérons une base $\mathcal{B} = (e_1, \ldots, e_n)$ de trigonalisation de $u$. Par le procédé d'orthonormalisation de Gram-Schmidt, on peut alors trouver une base orthonormée $\mathcal{C} = (f_1, \ldots, f_n)$ de $E$ telle que :
$$\forall i \in [\![1,n]\!]\quad \mathrm{Vect}(e_1, \ldots, e_i) = \mathrm{Vect}(f_1, \ldots, f_i).$$
D'après l'interprétation ci-dessus, la matrice de $u$ est alors également triangulaire supérieure dans la base $\mathcal{C}$. Autrement dit, un endomorphisme trigonalisable de $E$ peut être trigonalisé dans une base orthonormée.

**Proposition 33**
Soit $A$ une matrice représentant un endomorphisme $u$.
Alors $A$ est trigonalisable si, et seulement si, $u$ est trigonalisable.

**Démonstration.** Comme pour la proposition 23 de la page 109 en remplaçant « diagonalisable » et « diagonale » respectivement par « trigonalisable » et « triangulaire supérieure ». □

**Corollaire 34**
La matrice $A$ est trigonalisable si, et seulement si, son endomorphisme canoniquement associé est trigonalisable.

**Remarque** On aurait pu aussi choisir la forme triangulaire inférieure. En effet, si la matrice de $u \in \mathcal{L}(E)$ dans la base $(e_1, e_2, \ldots, e_n)$ est triangulaire supérieure, alors la matrice de $u$ dans la base $(e_n, e_{n-1}, \ldots, e_1)$ est triangulaire inférieure (attention : ce n'est pas la transposée !).

**Point méthode**
- Une base de trigonalisation commençant par un vecteur propre, pour trigonaliser un endomorphisme $u$, on commence souvent par compléter un vecteur propre de $u$ en une base de $E$, base dans laquelle la matrice de $u$ est donc de la forme :
$$\begin{pmatrix} \lambda & L \\ 0 & A \end{pmatrix} \in \mathcal{M}_n(\mathbb{K}) \quad\text{où}\quad A \in \mathcal{M}_{n-1}(\mathbb{K}) \text{ et } L \in \mathcal{M}_{1,n-1}(\mathbb{K}).$$
- Il suffit alors de montrer que l'on peut prendre $A$ triangulaire supérieure pour conclure. Comme la matrice $A$ n'est pas *a priori* la matrice d'un endomorphisme induit par $u$, on raisonne le plus souvent matriciellement en trigonalisant la matrice $A$.

**Remarques**
- La démonstration du théorème 35 de la page ci-contre est une illustration de cette méthode.
- Il peut être parfois plus intéressant d'utiliser la forme suivante :
$$\begin{pmatrix} \lambda I_p & B \\ 0 & A \end{pmatrix} \quad\text{où}\quad A \in \mathcal{M}_{n-p}(\mathbb{K}) \text{ et } B \in \mathcal{M}_{p,n-p}(\mathbb{K})$$
  en complétant une base du sous-espace propre $E_\lambda(u)$ en une base de $E$.

## L9 p. 26
### 2 Utilisation du polynôme caractéristique

**Théorème 35** [Exo 3.28]
Un endomorphisme $u \in \mathcal{L}(E)$ est trigonalisable si, et seulement si, son polynôme caractéristique est scindé sur $\mathbb{K}$.

**Remarque** De plus on voit, en adaptant la démonstration ci-dessous, que quel que soit l'ordre dans lequel on écrit la liste $(\lambda_1, \ldots, \lambda_n)$ des valeurs propres de $u$, comptées avec ordre de multiplicité, on peut trouver une base de $E$ dans laquelle la matrice de $u$ est triangulaire supérieure avec $(\lambda_1, \ldots, \lambda_n)$ pour diagonale.

**Démonstration.** D'après la proposition 33 de la page précédente, il est équivalent d'établir le résultat pour les matrices ou pour les endomorphismes.
- Si $A \in \mathcal{M}_n(\mathbb{K})$ est trigonalisable, alors son polynôme caractéristique est égal à celui d'une matrice triangulaire supérieure ; il est donc scindé sur $\mathbb{K}$, d'après la proposition 16 de la page 103.
- Montrons la réciproque par récurrence. Posons, pour $n \in \mathbb{N}^*$ :
  - $H_n$ : « Tout endomorphisme d'un $\mathbb{K}$-espace vectoriel de dimension $n$ dont le polynôme caractéristique est scindé est trigonalisable. »
  - $H'_n$ : « Toute matrice de $\mathcal{M}_n(\mathbb{K})$ dont le polynôme caractéristique est scindé est trigonalisable. »

  Il est clair que les deux énoncés $H_n$ et $H'_n$ sont équivalents. Ainsi, dans l'hérédité, on démontrera l'implication $H'_n \Rightarrow H_{n+1}$.
  **Initialisation :** $H_1$ est immédiat.
  **Hérédité :** Soit $n \geqslant 1$ ; supposons $H'_n$. Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension $n+1$ et $u \in \mathcal{L}(E)$ tel que $\chi_u$ soit scindé. Utilisons le point méthode de la page précédente.
  Comme $\chi_u$ est scindé de degré $n+1 \geqslant 1$, il possède une racine. Par conséquent, il existe $\lambda \in \mathrm{Sp}(u)$. Prenons un vecteur propre associé et complétons-le en une base $\mathcal{B}$ de $E$ de sorte que :
$$\mathrm{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} \lambda & L \\ 0 & A \end{pmatrix} \quad\text{avec}\quad L \in \mathcal{M}_{1,n}(\mathbb{K}) \text{ et } A \in \mathcal{M}_n(\mathbb{K}).$$
  Le calcul du polynôme caractéristique de cette matrice triangulaire par blocs donne $\chi_u = (X - \lambda)\chi_A$. Comme $\chi_u$ est scindé sur $\mathbb{K}$, on en déduit que $\chi_A$ l'est également.
  D'après $H'_n$, il existe donc $P \in \mathcal{GL}_n(\mathbb{K})$ tel que $P^{-1}AP$ soit triangulaire supérieure.
  Notons $Q = \begin{pmatrix} 1 & 0 \\ 0 & P \end{pmatrix}$. Il s'agit d'une matrice inversible de $\mathcal{M}_{n+1}(\mathbb{K})$ dont l'inverse est $Q^{-1} = \begin{pmatrix} 1 & 0 \\ 0 & P^{-1} \end{pmatrix}$ (il suffit de vérifier que le produit vaut $I_{n+1}$).
  Un produit par blocs donne alors :
$$\begin{aligned} Q^{-1}\mathrm{Mat}_{\mathcal{B}}(u)Q &= \begin{pmatrix} 1 & 0 \\ 0 & P^{-1} \end{pmatrix}\begin{pmatrix} \lambda & L \\ 0 & A \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & P \end{pmatrix} \\ &= \begin{pmatrix} \lambda & L \\ 0 & P^{-1}A \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & P \end{pmatrix} = \begin{pmatrix} \lambda & LP \\ 0 & P^{-1}AP \end{pmatrix}. \end{aligned}$$
  Ainsi $Q^{-1}\mathrm{Mat}_{\mathcal{B}}(u)Q$, qui est la matrice de $u$ dans une certaine base de $E$, est triangulaire supérieure, ce qui permet de conclure que $u$ est trigonalisable. Cela prouve $H_{n+1}$. □

## L9 p. 27
**Ex. 40.** Comme une matrice et sa transposée ont même polynôme caractéristique, on en déduit qu'une matrice $A$ est trigonalisable si, et seulement si, $A^T$ est trigonalisable.

**Ex. 41.** Si $u$ est trigonalisable et si $F$ est un sous-espace vectoriel de $E$ stable par $u$, alors l'endomorphisme induit $u_F$ est aussi trigonalisable.
En effet, le polynôme caractéristique de $u_F$ divise celui de $u$ qui est scindé. Ainsi, le polynôme caractéristique de $u_F$ est scindé donc $u_F$ est trigonalisable.

**Corollaire 36**
Si $E$ est un $\mathbb{C}$-espace vectoriel de dimension finie, alors tout endomorphisme de $E$ est trigonalisable.
Toute matrice carrée à coefficients dans $\mathbb{C}$ est trigonalisable sur $\mathbb{C}$.

**Démonstration.** Le théorème de d'Alembert-Gauss nous dit que le polynôme caractéristique est scindé, ce qui permet de conclure d'après le théorème 35 de la page précédente. □

**Ex. 42.** Soit $A = \begin{pmatrix} 0 & 3 & 3 \\ -1 & 8 & 6 \\ 2 & -14 & -10 \end{pmatrix}$.
On peut remarquer que l'on a $C_3 - C_2 = 2C_1$, donc que $A$ n'est pas inversible.
- Calculons $\chi_A$. Soit $\lambda \in \mathbb{K}$. L'opération $C_2 \leftarrow C_2 + 2C_1 - C_3$ donne :
$$\chi_A(\lambda) = \begin{vmatrix} \lambda & 2\lambda & -3 \\ 1 & \lambda & -6 \\ -2 & -\lambda & \lambda+10 \end{vmatrix} = \lambda\begin{vmatrix} \lambda & 2 & -3 \\ 1 & 1 & -6 \\ -2 & -1 & \lambda+10 \end{vmatrix}.$$
  Les opérations élémentaires $L_1 \leftarrow L_1 - 2L_2$ et $L_3 \leftarrow L_3 + L_2$, puis un développement par rapport à la deuxième colonne, donnent :
$$\chi_A(\lambda) = \lambda\begin{vmatrix} \lambda-2 & 0 & 9 \\ 1 & 1 & -6 \\ -1 & 0 & \lambda+4 \end{vmatrix} = \lambda\begin{vmatrix} \lambda-2 & 9 \\ -1 & \lambda+4 \end{vmatrix} = \lambda(\lambda+1)^2.$$
  Une liste de valeurs propres de $A$ est donc $(0, -1, -1)$. Comme la matrice :
$$A + I_3 = \begin{pmatrix} 1 & 3 & 3 \\ -1 & 9 & 6 \\ 2 & -14 & -9 \end{pmatrix}$$
  n'est pas de rang $1$, la dimension de $E_{-1}(A)$ n'est pas égale à $2$, ordre de multiplicité de la valeur propre $-1$. D'après le théorème 29 de la page 113, la matrice $A$ n'est pas diagonalisable.
- Comme $\chi_A$ est scindé, la matrice $A$ est trigonalisable, d'après le théorème 35 de la page précédente.
  En étudiant les systèmes $AX = 0$ et $AX = -X$, on obtient facilement que :
$$E_0(A) = \mathrm{Vect}(u) \text{ avec } u = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix} \quad\text{et}\quad E_{-1}(A) = \mathrm{Vect}(v) \text{ avec } v = \begin{pmatrix} 3 \\ 3 \\ -4 \end{pmatrix}.$$

## L9 p. 28
On peut compléter $(u, v)$ en une base de $\mathbb{K}^3$ à l'aide de $w = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$.
  En notant $P = \begin{pmatrix} 2 & 3 & 1 \\ 1 & 3 & 0 \\ -1 & -4 & 0 \end{pmatrix}$, la matrice de passage de la base canonique de $\mathbb{K}^3$ à la base $(u, v, w)$, il existe $(\alpha, \beta, \gamma) \in \mathbb{K}^3$ tel que :
$$P^{-1}AP = \begin{pmatrix} 0 & 0 & \alpha \\ 0 & -1 & \beta \\ 0 & 0 & \gamma \end{pmatrix} \quad\text{avec}\quad \gamma = -1 \text{ puisque } \mathrm{tr}\,A = -2.$$
  On pourrait alors calculer $P^{-1} = \begin{pmatrix} 0 & 4 & 3 \\ 0 & -1 & -1 \\ 1 & -5 & -3 \end{pmatrix}$ pour obtenir $P^{-1}AP$ mais il est plus simple d'écrire $Aw = \begin{pmatrix} 0 \\ -1 \\ 2 \end{pmatrix} = 2u - v - w$ (par résolution d'un système) pour en déduire la matrice, dans la base $(u, v, w)$, de l'endomorphisme canoniquement associé à $A$, soit $P^{-1}AP = \begin{pmatrix} 0 & 0 & 2 \\ 0 & -1 & -1 \\ 0 & 0 & -1 \end{pmatrix}$.

### 3 Théorème de Cayley-Hamilton

**Théorème 37 (Théorème de Cayley-Hamilton)**
Le polynôme caractéristique de $u$ annule $u$, c'est-à-dire $\chi_u(u) = 0$.
De même, si $A \in \mathcal{M}_n(\mathbb{K})$, alors $\chi_A(A) = 0$. (Démonstration (non exigible) page 125)

**Corollaire 38**
Le polynôme minimal d'un endomorphisme d'un espace vectoriel de dimension finie $n$ est de degré inférieur ou égal à $n$.
On a le même résultat pour une matrice carrée de taille $n$.

**Démonstration.** En effet, le polynôme minimal, qui divise tout polynôme annulateur, divise le polynôme caractéristique qui est de degré $n$. □

### 4 Utilisation d'un polynôme annulateur

**Remarque** Rappelons qu'un polynôme scindé est *non nul* par définition.

**Théorème 39**
L'endomorphisme $u$ est trigonalisable si, et seulement s'il possède un polynôme annulateur scindé.
On a le même résultat pour $A \in \mathcal{M}_n(\mathbb{K})$. (Démonstration page 126)

**Principe de démonstration.**
- Si $u$ est trigonalisable, son polynôme caractéristique est scindé, et il est annulateur d'après le théorème de Cayley-Hamilton.
- Pour la réciproque, on procède par récurrence, à l'aide du point méthode de la page 116.

## L9 p. 29
**Corollaire 40**
L'endomorphisme $u$ est trigonalisable si, et seulement si, son polynôme minimal est scindé.
On a le même résultat pour $A \in \mathcal{M}_n(\mathbb{K})$.

**Cas des endomorphismes nilpotents**

**Proposition 41**
- Un endomorphisme est nilpotent si, et seulement s'il est trigonalisable et toutes ses valeurs propres sont nulles.
- Une matrice est nilpotente si, et seulement si, elle est semblable à une matrice triangulaire supérieure stricte.

**Démonstration.**
- Un endomorphisme nilpotent est annulé par un polynôme scindé de la forme $X^k$, donc est trigonalisable d'après le théorème 39 de la page précédente. D'autre part, d'après la proposition 12 de la page 100, ses valeurs propres sont racines de $X^k$, donc sont toutes nulles.
- Soit $u$ un endomorphisme trigonalisable ayant toutes ses valeurs propres nulles. Son polynôme caractéristique est donc $X^n$ et d'après le théorème de Cayley-Hamilton, on a donc $u^n = 0$, ce qui prouve que $u$ est nilpotent.

Le deuxième résultat est la traduction matricielle de ce que l'on vient de montrer. □

**Remarque** En particulier, une matrice triangulaire supérieure stricte est nilpotente.

**Corollaire 42**
- Si $\dim E = n$, un endomorphisme de $E$ est nilpotent si, et seulement si, son polynôme caractéristique est $X^n$.
- Une matrice $A \in \mathcal{M}_n(\mathbb{K})$ est nilpotente si, et seulement si, son polynôme caractéristique est $X^n$.

**Démonstration.** C'est une reformulation de la proposition précédente en utilisant le théorème 35 de la page 117. □

### 5 Sous-espaces caractéristiques

**Théorème 43**
Soit $u \in \mathcal{L}(E)$ dont le polynôme caractéristique $\chi_u = \prod_{\lambda\in\mathrm{Sp}(u)}(X - \lambda)^{m(\lambda)}$ est scindé.
On a la décomposition :
$$E = \bigoplus_{\lambda\in\mathrm{Sp}(u)} \mathrm{Ker}(u - \lambda\,\mathrm{Id}_E)^{m(\lambda)}.$$

**Démonstration.** D'après le théorème de Cayley-Hamilton, on a $\chi_u(u) = 0$ et le lemme de décomposition des noyaux donne alors le résultat puisque les polynômes $(X - \lambda)^{m(\lambda)}$ sont premiers entre eux deux à deux. □
