# Corrections des erreurs signalées

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R47 | preuves/I.tex | L2 p.26 | seconde expression : $\sum_{\ell=1}^{q}\sum_{k=1}^{q}$ | $\sum_{\ell=1}^{p}\sum_{k=1}^{q}$ | la somme précédente, sur la même ligne, va de ℓ = 1 à p |
| 2 | R92 | exemples/III.tex | L2 p.17 | la matrice $CL$ appartient à $\mathcal{M}_1(\mathbb{K})$ | la matrice $LC$ appartient à $\mathcal{M}_1(\mathbb{K})$ | C colonne, L ligne ; la ligne précédente isole LC |
| 3 | R98 | corps/III.tex | L1 p.6 | $k_0$ au moins égal à 2 (car $N^0=I_n$) | au moins égal à 1 (car $A^0=I_n$), et à 2 si $A$ non nulle (mention grise) | la matrice nulle est nilpotente d'indice 1 (C4) ; N renommé A comme dans la remarque |
| 4 | R102 | methodes/III.tex | L1 p.6 | $(D+N)^m\ \sum$ | $(D+N)^m=\sum$ | signe = manquant (binôme de Newton) |
| 5 | R105 | exemples/III.tex | L1 p.6 | $n\geq 2$ ; $\sum_{k=0}^{n}$ | $m\geq 2$ ; $\sum_{k=0}^{m}$ | l'exposant est m ; la somme suivante va jusqu'à m |
| 6 | R114 | corps/III.tex | L2 p.16 | $(\lambda I_n)M=\lambda M=M(\lambda I_n)$ | $(\lambda I_n)A=\lambda A=A(\lambda I_n)$ (mention grise) | la phrase introduit A et non M |
| 7 | R171 | exemples/IV.tex | L1 p.9 | $L_2\leftrightarrow L_2$ | $L_1\leftrightarrow L_2$ | la matrice suivante échange les lignes 1 et 2 |
| 8 | R173 | exemples/IV.tex | L2 p.24 | ce qui facile la suite | ce qui facilite la suite | coquille |
| 9 | R179 | methodes/IV.tex | L1 p.10 | calculer 'inverse | calculer l'inverse | coquille |
| 10 | R178 | exemples/IV.tex | L1 p.10 | trois matrices juxtaposées après « A = » | $A=\ldots$, $A^2=\ldots$, $A^3=\ldots$ (produit A×A conservé) | la phrase annonce le calcul de A, A², A³ |
| 11 | R180 | exemples/IV.tex | L1 p.10 | En vertu du théorème (R160) | En vertu du corollaire (R149) | R160 porte sur l'inversibilité à gauche ou à droite ; R149 énonce la conservation de l'inversibilité |
| 12 | R163 | preuves/IV.tex | L2 p.31 | permettant transformer | permettant de transformer | coquille |
| 13 | R154 | preuves/IV.tex | L3 p.18 | $U$ à la forme | $U$ a la forme | coquille |
| 14 | R189 | preuves/V.tex | L6 p.7 | $(\lambda x+\mu y)=u(\ldots)$ | $u(\lambda x+\mu y)=u(\ldots)$ | la ligne aboutit à $\lambda u(x)+\mu u(y)$ |
| 15 | R189 | preuves/V.tex | L6 p.7 | Si $(x_1,\ldots,x_n)$ | Si $x=(x_1,\ldots,x_n)$ | parallèle avec y |
| 16 | R216 | methodes/VI.tex | L4 p.4-5 | $u\in\mathbb{K}(E,F)$ | $u\in\mathcal{L}(E,F)$ | la suite de la méthode écrit $\mathcal{L}(E,F)$ |
| 17 | R242 | exemples/VI.tex | L6 p.16 | Soit $r_\theta$ la matrice de la rotation | Soit $r_\theta$ la rotation | la phrase suivante parle de la matrice de r_θ |
| 18 | R247 | exemples/VI.tex | L4 p.7 | $P(X)=aX^2+bX+X$ | $P(X)=aX^2+bX+c$ | la ligne suivante écrit aX²+bX+c |
| 19 | R247 | exemples/VI.tex | L4 p.7 | colonne (a, b, c) | colonne (c, b, a) | base (1, X, X²) ; le résultat de la source correspond à cet ordre |
| 20 | R247 | exemples/VI.tex | L4 p.7 | $u^{-1}(\ldots)$ sans facteur | facteur $\frac13$ ajouté | $A^{-1}$ porte le facteur 1/3 |
| 21 | R251 | exemples/VI.tex | L5 p.7 | $n$ quelconque | avec $n\geq 2$ (mention grise) | pour n = 1, $J-I_1=0$ : la famille n'est pas une base |
| 22 | R262 | preuves/VII.tex | L5 p.9 | l'endomorphisme canoniquement associé à A | l'application linéaire canoniquement associée à A | A est de taille (n,p) ; définition 5 de L5 |
| 23 | R268 | preuves/VII.tex | L5 p.22 | $u(e_j)$ | $u(e_p)$ | le second membre porte sur $C_1,\ldots,C_p$ |
| 24 | R293 | methodes/VII.tex | L4 p.9 | une base de $E_p$ | une base de $E$ | la famille est dans E, de dimension n |
| 25 | R328 | exemples/VIII.tex | L5 p.18 | supplémentaires dans $E$ | supplémentaires dans $\mathbb{K}^n$ | la décomposition écrite ensuite est celle de $\mathbb{K}^n$ |

## Signalées non corrigées

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 26 | R185 | corps/V.tex | L4 p.8 | $\mathrm{rg}$ d'une famille de p vecteurs écrit avec $a_n$ | inchangé | sans objet : le cours écrit déjà v_p (version L6) |
| 27 | R213 | corps/VI.tex | L4 p.1 | $a(e_n)$ au lieu de $a(e_p)$ | inchangé | sans objet : le cours écrit déjà u(e_p) |
| 28 | R225 | exemples/VI.tex | L4 p.6 | $\mathrm{Rot}_\theta(i)$ écrit deux fois | inchangé | sans objet : exemple rédigé d'après L5, déjà correct |
| 29 | R262 | corps/VII.tex | L4 p.3 | Im A engendrée par $a_1,\ldots,a_n$ | inchangé | sans objet : le cours écrit déjà les p colonnes |
| 30 | R268 | preuves/VII.tex | L5 p.22 | isomorphisme noté ψ puis Ψ | inchangé | sans objet : le cours emploie la seule notation φ |
