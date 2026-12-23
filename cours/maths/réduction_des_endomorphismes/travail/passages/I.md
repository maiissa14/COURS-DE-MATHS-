# Partie I : lignes du tableau

| R1 | Introduction : but de la réduction (matrice la plus simple possible, objectifs, forme diagonale, limites) | remarque | L2:p1,L4:p1,L5:p1 | I.A.1 | garder L2, résumé fidèle ; portrait de C. Jordan non repris (décoratif) |
| R2 | Valeur propre d'un endomorphisme | définition | L1:p5,L2:p2,L3:p1,L5:p1,L6:p1 | I.A.1 | mixte ; E de dimension quelconque ; préciser λ ∈ K, x non nul |
| R3 | Vecteur propre d'un endomorphisme, associé à une valeur propre ; éléments propres | définition | L1:p5,L2:p2,L3:p1,L5:p1,L6:p2 | I.A.1 | mixte L2 et L6 (unicité de λ pour un vecteur propre donné) |
| R4 | Spectre d'un endomorphisme | définition | L1:p5,L2:p2,L3:p3,L5:p1,L6:p1 | I.A.1 | contradiction C4 (dimension finie seulement ou quelconque) ; garder la notation avec K en indice de L5 |
| R5 | Équation aux éléments propres u(x) = λx | définition | L1:p5 | I.A.1 | garder L1 (vocabulaire) |
| R6 | Un vecteur propre n'est jamais nul ; ensemble des vecteurs propres associés à λ | mise en garde | L1:p5,L2:p2 | I.A.1 | mixte |
| R7 | Tout multiple non nul d'un vecteur propre est un vecteur propre | propriété | L1:p5,L5:p1 | I.A.1 | garder L5 (α non nul) ; ERREUR L1 p5 : « tout vecteur de Vect(x) est un vecteur propre » est faux pour le vecteur nul (indice : remarque L1 p5, un vecteur propre ne peut pas être nul) |
| R8 | x non nul est vecteur propre si et seulement si Vect(x) est stable par u | théorème et preuve | L1:p5,L2:p2,L3:p1,L6:p2 | I.A.2 | énoncé mixte ; preuve L1 (à connaître) |
| R9 | Droites invariantes de deux transformations du plan : homothétie de rapport 2 et matrice diag(2, 3) | exemple | L4:p1 | I.A.2 | garder L4 |
| R10 | Méthode : justifier qu'un vecteur x est vecteur propre de u | méthode | L6:p10 | I.A.2 | garder L6, méthode 3.4 |
| R11 | x = (-1, -2, 1) est vecteur propre d'une matrice 3x3 | exemple | L6:p10-11 | I.A.2 | garder L6, exemple 3.4 ; renvoi à la méthode R10 |
| R12 | E_λ(u) = ensemble des x tels que u(x) = λx = Ker(u - λ id) = Ker(λ id - u) | propriété et preuve | L1:p6,L2:p2,L5:p3 | I.B.1 | énoncé L1 ; preuve L1 |
| R13 | E_λ(u) est un sous-espace vectoriel de E | théorème et preuve | L1:p6,L2:p2,L6:p3 | I.B.1 | deux preuves L1 (noyau ; combinaisons linéaires) ; ERREUR L1 p6 : « or u = id_E ∈ L(E) » à lire u - λ id_E ; ERREUR L1 p6 : « x·(αx+βx') » à lire λ·(αx+βx') |
| R14 | Sous-espace propre associé à une valeur propre | définition | L1:p6,L2:p2,L3:p2,L5:p3,L6:p3 | I.B.1 | contradiction C3 (λ valeur propre ou λ quelconque dans K) ; rappeler que E_λ(u) contient en plus le vecteur nul |
| R15 | λ valeur propre si et seulement si Ker(λ id - u) est non réduit au vecteur nul | propriété et preuve | L1:p7,L2:p2,L3:p2,L5:p3 | I.B.1 | énoncé mixte ; preuve L1 ; ERREUR L1 p7 : dernière ligne « E_λ(u) = (0_E) » à lire E_λ(u) ≠ {0_E} |
| R16 | λ valeur propre si et seulement si λ id - u n'est pas injectif | propriété et preuve | L1:p7,L2:p2,L3:p2,L6:p1 | I.B.1 | énoncé mixte (dimension quelconque) ; preuve L1 |
| R17 | Un sous-espace propre est de dimension au moins 1 ; si λ n'est pas valeur propre, E_λ(u) = {0} | remarque | L1:p7,L2:p2,L5:p3,L6:p3 | I.B.1 | mixte |
| R18 | Méthode : justifier que λ est valeur propre de u | méthode | L6:p10 | I.B.1 | garder L6, méthode 3.3 (troisième point : dimension finie, renvoi à II.B.3) |
| R19 | 0 valeur propre si et seulement si Ker(u) non réduit à 0, si et seulement si u non injectif ; Ker(u) = E_0(u) | propriété et preuve | L1:p7-8,L2:p2,L3:p2 | I.B.2 | mixte ; preuve L1 ; cas particuliers E_0, E_1, E_{-1} de L3 |
| R20 | u injectif si et seulement si 0 n'est pas valeur propre | corollaire et preuve | L1:p8 | I.B.2 | garder L1 |
| R21 | En dimension finie, u bijectif si et seulement si 0 n'est pas valeur propre | corollaire et preuve | L1:p8 | I.B.2 | garder L1 |
| R22 | E_λ(u) est stable par u, et u y induit l'homothétie de rapport λ | propriété et preuve | L1:p8,L5:p3 | I.B.3 | énoncé L1 ; preuve L1 ; preuve de L5 pour la stabilité = deuxième preuve de (i) |
| R23 | Matrice par blocs de u dans une base adaptée à E_λ(u) et à un supplémentaire | remarque | L1:p8 | I.B.3 | garder L1 (dimension finie) ; ERREUR L1 p8 : bloc supérieur droit dans M_{n-k,k}(K), à lire M_{k,n-k}(K), et bloc nul de taille (n-k, k) ; blocs renommés R et S |
| R24 | Si u et v commutent, tout sous-espace propre de u est stable par v | propriété et preuve | L2:p2 | I.B.3 | HP PT/PTSI ; garder L2, avec la remarque « v(x) peut être nul » |
| R25 | Si u et v commutent et si dim E_λ(u) = 1, un vecteur propre de u associé à λ est vecteur propre de v | exemple | L6:p11 | I.B.3 | HP PT/PTSI ; garder L6, exemple 3.5 (f, g renommés u, v) |
| R26 | Éléments propres d'une homothétie : spectre {κ}, E_κ(h) = E | propriété et preuve | L1:p7,19,L2:p2,L3:p5 | I.B.4 | énoncé L1, compléter E non réduit à 0 ; preuve L1 p19 (exemple 1.3.1 a) ; ERREUR L1 p19 : « hx = λx » à lire kx = λx (k : rapport), et Sp(u), u(x) à lire Sp(h), h(x) ; répond à l'exercice 1 de L2 |
| R27 | Éléments propres d'un projecteur : spectre {0, 1}, E_0(p) = G, E_1(p) = F | propriété et preuve | L1:p5,7,19,L2:p2,L3:p5,L5:p11,L6:p4 | I.B.4 | énoncé mixte, compléter F et G non réduits à 0, soit p différent de 0 et de id (L6 p4, L1 p23) ; preuve L1 p19 (exemples 1.1.1 et 1.3.1 b) ; ERREUR L1 p19 : « λx = λx × λx » à lire λx = λ²x ; « p(x) = λx » sur F à lire p(x) = 1x ; Sp(u) à lire Sp(p) |
| R28 | Éléments propres d'une symétrie : spectre {-1, 1}, E_{-1}(s) = G, E_1(s) = F | propriété et preuve | L1:p7,20,L2:p2,L3:p5,L5:p11,L6:p5 | I.B.4 | énoncé mixte, compléter F et G non réduits à 0, soit s différente de id et de -id (L6 p5) ; preuve L1 p20 (conclusion λ² = 1 non écrite dans la source) ; « réflexion » de L5 renommée symétrie |
| R29 | Figure : projection sur F parallèlement à G | figure | L1:p19 | I.B.4 | figure à extraire (L1 p19) |
| R30 | Vecteurs invariants : F = Im p = Ker(p - id) ; idem pour une symétrie | remarque | L1:p7,19 | I.B.4 | garder L1 |
| R31 | Projection de K^n qui annule la dernière coordonnée : spectre {0, 1}, E_0 et E_1, somme directe | exemple | L5:p2,4 | I.B.4 | garder L5, exemples 2 et 5 réunis |
| R32 | Endomorphisme f d'un C-espace vectoriel tel que f² = -f : valeurs propres 0 et -1, forme du polynôme caractéristique | exemple | L5:p8 | I.B.4 | garder L5, exemple 8 ; ERREUR L5 p8 : « symétrie, c'est-à-dire f² = -f » ; une symétrie vérifie s² = id (L6 p5) ; proposer de supprimer « une symétrie, c'est-à-dire » ; utilise II.B (renvoi) |
| R33 | Méthode : valeurs propres en dimension infinie, par analyse-synthèse sur u(x) = λx | méthode | L6:p8 | I.B.5 | garder L6, méthode 3.1 |
| R34 | Éléments propres de u(P) = (X²-X)P(1) + (X²+X)P(-1) sur R[X] | exemple | L6:p8-9 | I.B.5 | garder L6, exemple 3.1 |
| R35 | Dérivation sur les fonctions de classe C infini : tout réel est valeur propre, E_λ = Vect(x -> exp(λx)) ; liberté de la famille des exponentielles | exemple | L1:p7,20,L2:p3,L5:p3 | I.B.5 | mixte L1 (résolution) et L2 (liberté, répond à l'exercice 3 de L3) ; ERREUR L1 p20 : « E_λ(d) = 1 » à lire dim E_λ(d) = 1 ; ERREUR L2 p3 : Ker(φ - λ id) à lire Ker(ψ - λ id) |
| R36 | Dérivation sur R[X] : 0 est la seule valeur propre, E_0 = R_0[X] | exemple | L1:p7,20-21,L2:p3 | I.B.5 | garder les trois méthodes de L1 |
| R37 | Dérivation sur R_n[X] : spectre {0} | exemple | L5:p3 | I.B.5 | garder L5 (dimension finie : distinct de R36) |
| R38 | Somme et somme directe de deux sous-espaces | définition | L5:p5 | I.C.1 | garder L5 (« en somme directe » et « en somme directe dans E ») |
| R39 | Somme et somme directe de plusieurs sous-espaces | définition | L2:p7,L5:p5 | I.C.1 | garder L5 (unicité de la décomposition du vecteur nul, version du programme) ; la forme de L2 (unicité pour tout vecteur) est R40 |
| R40 | Somme directe si et seulement si chaque vecteur de la somme se décompose de façon unique | propriété | L2:p7,L5:p5-6 | I.C.1 | garder L5, sans preuve |
| R41 | Réunion (concaténation) de bases de sous-espaces en somme directe : base de E | propriété | L2:p7,L5:p6 | I.C.1 | mixte (équivalence de L2), sans preuve |
| R42 | Somme directe si et seulement si dimension de la somme = somme des dimensions | propriété | L2:p7,L5:p6 | I.C.1 | garder L5, compléter dimension finie ; sans preuve |
| R43 | Droites engendrées par une famille libre, par une base | exemple | L5:p5 | I.C.1 | garder L5, exemple 6 |
| R44 | Deux sous-espaces propres associés à des valeurs propres distinctes sont en somme directe | propriété et preuve | L2:p2 | I.C.2 | garder L2 |
| R45 | Une somme finie de sous-espaces propres associés à des valeurs propres distinctes est directe | théorème et preuve | L1:p8-9,L2:p3,L3:p2,L5:p3-5,L6:p3 | I.C.2 | énoncé mixte ; même preuve par récurrence dans L1, L2, L5 : garder la plus complète ; ERREUR L5 p5 : « famille de n-1 vecteurs » à lire r-1 |
| R46 | La somme des E_λ(u), λ dans Sp(u), est directe | corollaire | L1:p9 | I.C.2 | garder L1 ; compléter spectre fini (programme : famille finie) |
| R47 | Une famille de vecteurs propres associés à des valeurs propres deux à deux distinctes est libre | corollaire et preuve | L1:p9,L2:p3,L3:p2,L4:p4,L5:p4,L6:p3 | I.C.3 | énoncé mixte ; première preuve L2 (somme directe), deuxième preuve L4 (récurrence, écrite pour une matrice) |
| R48 | En dimension finie n, au plus n valeurs propres distinctes (par la liberté) ; infinité possible en dimension infinie | corollaire et preuve | L1:p9,L2:p3,L5:p4 | I.C.3 | mixte ; préciser « distinctes » ; preuve L2 ; autre justification en R75 |
| R49 | Endomorphisme de R^3 de valeurs propres -4, 2, 0 : vecteurs propres et base de vecteurs propres | exemple | L5:p2,4 | I.C.3 | garder L5, exemples 1 et 4 réunis |

# Passages sources

## L1 p. 5
Chapitre 9 — RÉDUCTION DES ENDOMORPHISMES ET DES MATRICES

# 1. Éléments propres d'un endomorphisme

## 1.1. Valeurs propres d'un endomorphisme

**Définition : Valeur propre d'un endomorphisme**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
- Un scalaire $\lambda$ est une **valeur propre de $u$** s'il existe un vecteur **non nul** $x$ de $E$ tel que : $u(x)=\lambda x$.
- L'ensemble des valeurs propres de l'endomorphisme $u$ est appelé spectre de $u$ et noté $\mathrm{Sp}(u)$.

Exemple 1.1.1 : Soit $p$ un projecteur de $E$, sur $F$ parallèlement à $G$ avec $F\oplus G=E$. Déterminer les valeurs propres de $p$.

## 1.2. Vecteurs propres d'un endomorphisme

**Définition : Vecteur propre d'un endomorphisme**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $x$ un vecteur **non nul** de $E$.
Le vecteur $x$ est un **vecteur propre de $u$** s'il existe un scalaire $\lambda$ de $K$ tel que : $u(x)=\lambda x$.

Remarque : Un vecteur propre ne peut pas être nul. Le vecteur nul n'est jamais un vecteur propre.

Remarque : L'ensemble des vecteurs propres associés à une valeur propre $\lambda$ se note aussi $\{x\in E \,/\, x\ne 0_E \text{ et } u(x)=\lambda x\}$.

Vocabulaire : L'équation $u(x)=\lambda x$ est appelée **équation aux éléments propres**.

**Caractérisation des vecteurs propres par une droite stable**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $x\in E$ et $x\ne 0$.
$x$ est un vecteur propre de $u$ ssi $\mathrm{Vect}(x)$ est stable par $u$.

Démonstration **à connaître** par double implication
Soit $x\in E$ et $x\ne 0$.

$\Rightarrow$ Supposons que $x$ est un vecteur propre de $u$. Alors $\exists\lambda\in K,\ u(x)=\lambda x$.
Montrons que $\mathrm{Vect}(x)$ est stable par $u$, ie $u(\mathrm{Vect}(x))\subset \mathrm{Vect}(x)$.
Soit $y\in \mathrm{Vect}(x)$. Montrons que $u(y)\in\mathrm{Vect}(x)$,
donc $\exists\alpha\in K,\ y=\alpha x$. Alors $u(y)=u(\alpha x)=\alpha u(x)=\alpha\lambda x$. Donc $u(y)\in \mathrm{Vect}(x)$.

$\Leftarrow$ Supposons que $\mathrm{Vect}(x)$ est stable par $u$, ie $\forall y\in\mathrm{Vect}(x),\ u(y)\in\mathrm{Vect}(x)$,
or $x\in\mathrm{Vect}(x)$ donc $u(x)\in\mathrm{Vect}(x)$,
donc $\exists\lambda\in K,\ u(x)=\lambda x$ donc $x$ est un vecteur propre de $u$. ❑

## 1.3. Sous-espaces vectoriels propres d'un endomorphisme

Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
Supposons que $\lambda$ est une valeur propre de $u$.
Alors il existe un vecteur $x$ de $E$, non nul, tel que $u(x)=\lambda x$.
Si $x$ est un vecteur propre de $u$, alors tout vecteur de $\mathrm{Vect}(x)$ est un vecteur propre de $u$.

## L1 p. 6
Notons $V_\lambda$, l'ensemble $V$ des vecteurs propres de $u$, associés à la valeur propre $\lambda$.
L'ensemble $V_\lambda$ n'est pas un sous-espace vectoriel de $E$ car il ne contient pas le vecteur nul.
En revanche, on peut démontrer que $E_\lambda(u)=V_\lambda\cup\{0_E\}$ est un sous-espace vectoriel de $E$.
Notons que $E_\lambda(u)=\{x\in E\,/\,u(x)=\lambda x\}$.

**Propriété**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$E_\lambda(u)=\{x\in E\,/\,u(x)=\lambda x\}=\mathrm{Ker}(\lambda\,id_E-u)=\mathrm{Ker}(u-\lambda\,id_E)$.

Démonstration
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$E_\lambda(u)=\{x\in E/u(x)=\lambda x\}=\{x\in E/u(x)-\lambda x=0_E\}$
$=\{x\in E/\lambda x-u(x)=0_E\}=\{x\in E/(u-\lambda id_E)(x)=0_E\}$
$=\{x\in E/(\lambda id_E-u)(x)=0_E\}$
$=\mathrm{Ker}(u-\lambda id_E)=\mathrm{Ker}(\lambda id_E-u)$ ❑

**Théorème**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
L'ensemble $E_\lambda(u)=\{x\in E\,/\,u(x)=\lambda x\}$ est un sous-espace vectoriel de $E$.

Démonstration
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$E_\lambda(u)=\{x\in E/u(x)=\lambda x\}=\mathrm{Ker}(u-\lambda id_E)$
or $u=id_E\in L(E)$ donc $E_\lambda$ est un sev de E ❑

Remarque : Autre démonstration avec la caractérisation par stabilité par combinaisons linéaires.
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$E_\lambda\subset E$
$0_E\in E_\lambda(u)$ car $u(0_E)=0_E=\lambda 0_E$ donc $E_\lambda(u)\ne\varnothing$
Soit $(x,x')\in(E_\lambda(u))^2$ et $(\alpha,\beta)\in K^2$
Montrons que $\alpha x+\beta x'\in E_\lambda(u)$
on a : $u(\alpha x+\beta x')=\alpha u(x)+\beta u(x')$ car $u$ est linéaire
$=\alpha\cdot\lambda x+\beta\cdot\lambda x'=x\cdot(\alpha x+\beta x')$
Donc $E_\lambda(u)$ est stable par combinaison linéaire
Donc $E_\lambda(u)$ est un sev de E ❑

**Définition : Sous-espace vectoriel propre d'un endomorphisme**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
Supposons que $\lambda$ est une valeur propre de $u$.
La réunion de $\{0_E\}$ et de l'ensemble des vecteurs propres de l'endomorphisme $u$, associés à la valeur propre $\lambda$, est appelée **sous-espace vectoriel propre de $u$** et noté parfois $E_\lambda(u)$.
**Autrement dit**, $E_\lambda(u)=\{x\in E\,/\,u(x)=\lambda x\}=\mathrm{Ker}(\lambda id_E-u)=\mathrm{Ker}(u-\lambda id_E)$.

J'insiste ! $E_\lambda(u)$ est donc formé de tous les vecteurs propres associés à la valeur propre $\lambda$, ainsi que du vecteur nul $0_E$.

## L1 p. 7
**Conséquence immédiate**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$\lambda$ est valeur propre de $u$ si et seulement si $\mathrm{Ker}(\lambda id_E-u)\ne\{0_E\}$.

Démonstration
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$\lambda$ valeur propre de $u$ ssi $\exists x\in E,\ x\ne 0,\ u(x)=\lambda x$
$\iff \exists x\in E,\ x\ne 0, x\in E_\lambda(u)=\{y\in E/u(y)=\lambda y\}$
$\iff E_\lambda(u)=(0_E)$ ❑

Remarque : Si 0 est valeur propre de $u$, alors $\mathrm{Ker}(u)=E_0(u)$.
**Autrement dit**, le noyau de $u$, c'est le sous-espace vectoriel propre associé à la valeur propre 0, quand elle existe.

Pour commencer, on va rechercher les valeurs propres des endomorphismes remarquables que sont les homothéties vectorielles, les projecteurs et les symétries vectorielles.

Exemple 1.3.1. : Soit $E$ un $K$-espace vectoriel de dimension finie $n$. Soit $k\in K$. Soit $F$ et $G$ deux sous-espaces vectoriels supplémentaires dans $E$. Déterminer les valeurs propres et les sous-espaces vectoriels propres associés des endomorphismes suivants :
a. L'homothétie vectorielle $h$ de rapport $k$. b. Le projecteur $p$ sur $F$ parallèlement à $G$. c. La symétrie vectorielle $s$ par rapport à $F$, parallèlement à $G$.

**Propriétés**
Soit $E$ un $K$-espace vectoriel.
- Soit $k\in K$. Soit $h$ l'homothétie vectorielle de rapport $k$. La seule valeur propre de $h$ est $k$. De plus $E_k(h)=E$.
- Soit $F$ et $G$ deux sous-espaces vectoriels supplémentaires de $E$. Soit $p$ le projecteur sur $F$ parallèlement à $G$ et $s$ la symétrie vectorielle par rapport $F$ parallèlement à $G$.
  Les valeurs propres de $p$ sont 0 et 1. De plus, $E_0(p)=G$ et $E_1(p)=F$. = ensemble des vecteurs invariants par p
  Les valeurs propres de $s$ sont $-1$ et 1. De plus, $E_{-1}(s)=G$ et $E_1(s)=F$. = ensemble des vecteurs invariants par s

Exemple 1.3.2. : Soit $d$ l'endomorphisme de $E=C^\infty(\mathbb{R};\mathbb{R})$ défini par $d(f)=f'$. Déterminer les valeurs propres de $d$ et leurs sous-espaces vectoriels propres associés.

Exemple 1.3.3. : Soit $D$ l'endomorphisme de $E=\mathbb{R}[X]$ défini par $D(P)=P'$. Déterminer les valeurs propres de $D$ et leurs sous-espaces vectoriels propres associés.

Exemple 1.3.4. : Soit $\varphi$ l'endomorphisme de $E=\mathbb{R}[X]$ défini par $\varphi(P)=XP'$. Déterminer les valeurs propres de $\varphi$ et leurs sous-espaces vectoriels propres associés.

Remarque : Soit $\lambda$ une valeur propre de $u$. Soit $x$ un vecteur propre associé à $\lambda$.
Comme un vecteur propre est non nul, alors $x\ne 0_E$. Donc $x\in E_\lambda(u)$, donc $E_\lambda(u)\ne\{0_E\}$.
Donc $\dim E_\lambda(u)\ge 1$.
(Rappelons que le seul sous-espace vectoriel de dimension 0 est $\{0_E\}$).

Rappelons un résultat de PTSI : un endomorphisme est injectif si et seulement si son noyau est $\{0_E\}$.

**Propriété**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$\lambda$ est une valeur propre de $u$ si et seulement si l'endomorphisme $\lambda id_E-u$ n'est pas injectif.

Démonstration
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
On a vu que $\lambda$ valeur propre de $u$ ssi $\mathrm{Ker}(\lambda id_E-u)\ne\{0_E\}$
$\iff \lambda id_E-u$ non injectif ❑

## L1 p. 8
**Cas particulier** : la valeur propre 0.

**Conséquence immédiate 1**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
0 est valeur propre de $u$ si et seulement si $\mathrm{Ker}(u)\ne\{0_E\}$, si et seulement si $u$ n'est pas injectif.

Démonstration
On remplace $\lambda$ par 0 dans la propriété ci-dessus. ❑

**Conséquence immédiate 2**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
$u$ est injectif si et seulement si 0 n'est pas valeur propre de $u$.

Démonstration
C'est la contraposée de la conséquence immédiate 1. ❑

**Conséquence immédiate 3**
Soit $E$ un $K$-espace vectoriel **de dimension finie** et $u$ un endomorphisme de $E$.
$u$ est **bijectif** si et seulement si 0 n'est pas valeur propre de $u$.

Démonstration
C'est la conséquence immédiate 2 en dimension finie.
Rappelons qu'en dimension finie, $u$ injective $\iff u$ bijective. ❑

**Propriété**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
Supposons que $\lambda$ est une valeur propre de $u$. Notons $E_\lambda(u)$ le sous-espace vectoriel propre associé à $\lambda$.
Alors (i) $E_\lambda(u)$ est stable par $u$.
(ii) l'endomorphisme induit par $u$ sur $E_\lambda(u)$ est l'homothétie vectorielle de rapport $\lambda$.
**Autrement dit**, tout sous-espace vectoriel propre d'un endomorphisme est stable par cet endomorphisme.

Démonstration
Soit $\lambda$ une valeur propre de $u$ et $E_\lambda(u)$ le sous-espace vectoriel propre associé. $=\{x\in E/u(x)=\lambda x\}$
(i) Montrons que $\forall x\in E_\lambda(u),\ u(x)\in E_\lambda(u)$
Soit $x\in E_\lambda(u)$ alors $u(x)=\lambda x$ ce qu'appartient à $E_\lambda(u)$ car $E_\lambda(u)$ est un espace vectoriel
Donc $E_\lambda(u)$ est stable par $u$
(ii) Soit $v$ l'endomorphisme induit par $u$ sur $E_\lambda(u)$
$v:E_\lambda(u)\to E_\lambda(u),\ x\mapsto u(x)$
Soit $x\in E_\lambda(u)$ alors $v(x)=u(x)=\lambda x$ (première égalité : déf de $v$ ; seconde : déf de $E_\lambda(u)$)
Donc $v$ est l'homothétie vectorielle de rapport $\lambda$ ❑

Remarque : **En dimension finie.** Soit $E$ un $K$-espace vectoriel de dimension $n\in\mathbb{N}^*$, $u$ un endomorphisme de $E$, $\lambda\in K$ une valeur propre de $u$, $k\in[\![1;n]\!]$ la dimension de $E_\lambda(u)$, le sous-espace vectoriel propre associé à $\lambda$ et $(e_1;\dots;e_k)$ une base de $E_\lambda(u)$. Soit $G$ un supplémentaire de $E_\lambda(u)$ dans $E$. Soit $(e_{k+1};\dots;e_n)$ une base de $G$.
Soit $B=(e_1;\dots;e_n)$ la base de $E$ adaptée à la décomposition en somme directe.
Alors $\mathrm{Mat}_B(u)=\begin{pmatrix}\lambda I_k & A\\ O_{n-k} & B\end{pmatrix}$ où $A\in M_{n-k,k}(K)$ et $B\in M_{n-k}(K)$.

**Propriété**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
Toute somme finie de sous-espaces vectoriels propres associés à des valeurs propres **distinctes** est directe.

## L1 p. 9
Démonstration par récurrence
Soit $m\in\mathbb{N}^*$. Soit $(\lambda_i)_{i\in[\![1;m]\!]}$ une famille de valeurs propres deux à deux distinctes d'un endomorphisme $u$.
- **Initialisation.** Pour $m=1$. On a un seul sous-espace vectoriel propre associé à une unique valeur propre $\lambda_1$.
  $E_{\lambda_1}(u)=\bigoplus_{i=1}^{1}E_{\lambda_i}(u)$
- **Hérédité.** Soit $m\in\mathbb{N}^*$. Supposons que pour toute famille $(\lambda_i)_{i\in[\![1;m]\!]}$ de $m$ valeurs propres deux à deux distinctes, les sous-espaces vectoriels propres associés sont en somme directe.
  Démontrons que pour toute famille $(\lambda_i)_{i\in[\![1;m+1]\!]}$ de $m+1$ valeurs propres deux à deux distinctes, les sous-espaces vectoriels propres associés sont en somme directe.
  Soit une famille $(\lambda_i)_{i\in[\![1;m+1]\!]}$ de $m+1$ valeurs propres deux à deux distinctes.
  Soit $x_1,\dots,x_m,x_{m+1}$, $m+1$ vecteurs de $E_{\lambda_i}(u)$, chacun respectivement associé à la valeur propre $\lambda_1,\dots,\lambda_m,\lambda_{m+1}$.
  Démontrons que la seule décomposition du vecteur nul, c'est celle où tous les coefficients sont nuls.

Supposons que $x_1+\dots+x_m+x_{m+1}=0_E$ (1)
Montrons que $\forall i\in[\![1,m+1]\!],\ x_i=0_E$
Alors $(x_1+\dots+x_{m+1})=0_E$ donc $u(x_1)+\dots+u(x_{m+1})=0_E$
Donc $\lambda_1x_1+\lambda_2x_2+\dots+\lambda_mx_m+\lambda_{m+1}x_{m+1}=0_E$ (2)
$(2)-\lambda_{m+1}(1)$ donne $(\lambda_1-\lambda_{m+1})x_1+\dots+(\lambda_m-\lambda_{m+1})x_m+0_E=0_E$
Par hypothèse de récurrence $\forall i\in[\![1,m]\!],\ (\lambda_i-\lambda_{m+1})x_i=0_E$
Or $\forall i\in[\![1,m]\!],\ \lambda_i\ne\lambda_{m+1}$ donc $\forall i\in[\![1,m]\!],\ x_i=0_E$
Donc (1) devient $0_E+\dots+0_E+x_{m+1}=0_E$ donc $x_{m+1}=0_E$
car $0_E$ se décompose de façon unique selon $E_{\lambda_1}(u),\dots,E_{\lambda_m}(u)$ ❑

**Conséquence immédiate**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
$\sum_{\lambda\in\mathrm{Sp}(u)}E_\lambda(u)=\bigoplus_{\lambda\in\mathrm{Sp}(u)}E_\lambda(u)$.

**Conséquences immédiates**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
- Une famille de vecteurs propres associés à des valeurs propres distinctes deux à deux est libre.
- En **dimension finie $n$**, un endomorphisme ne peut pas avoir plus de $n$ valeurs propres. distincts

## 1.4. Éléments propres d'un endomorphisme **en dimension finie**

**Propriété**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$\lambda$ est une valeur propre de $u$ si et seulement si $\det(\lambda id_E-u)=0$.

Démonstration
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$\lambda$ valeur propre de $u$ $\iff \lambda id_E-u$ non injective
$\iff \lambda id_E-u$ non bijective car on est en dimension finie
$\iff \det(\lambda id_E-u)=0$ ❑

**Définition**
Soit $u$ un endomorphisme d'un $K$-espace vectoriel $E$ **de dimension finie**.
On appelle **polynôme caractéristique de $u$** et on note $\chi_u$, le polynôme suivant : $\chi_u(X)=\det(X.id_E-u)$.
(encadré en marge : La lettre $\chi$ se lit Khi)

Exemple 1.4.1. : Soit $f:\mathbb{R}^3\to\mathbb{R}^3:(x;y;z)\mapsto(2x;\,x+3y+z;\,2x+8y+z)$. Calculer le polynôme caractéristique de $f$.

Exemple 1.4.2. : Soit $g:\mathbb{R}^3\to\mathbb{R}^3:(x;y;z)\mapsto(-y+z;\,x-z;\,z)$. Calculer le polynôme caractéristique de $g$.

## L1 p. 19
(corrigés manuscrits, p. 19 à 27)

**Exemple 1.1.1 :**
$E$ : $\mathbb{K}$-ev. $F$ et $G$ des sev de $E$. $F\oplus G=E$. $p$ = projecteur sur $F$ parallèlement à $G$ ↳ projec° vectorielle

Rappel : $p:E\to E$, $x\mapsto p(x)=x_F$ (annotation : $x=x_F+x_G$, $x_F\in F$, $x_G\in G$)

[FIGURE p.19 : schéma d'une projection : plan $F=\mathrm{Im}\,p$, droite $G=\mathrm{Ker}\,p$, point $0_E$, vecteur $x$ et ses composantes $x_F$ et $x_G$]

on a $\forall x\in G,\ p(x)=0_E$ ; $\forall x\in F,\ p(x)=x$ ; $x=\underbrace{x}_{\in F}+\underbrace{0_E}_{\in G}$
1 est valeur propre de $p$
0 aussi
$\mathrm{Sp}(u)=\{0;1\}$

Remarque : quand $p(x)=x$, on dit que $x$ est un vecteur invariant.
$F=\mathrm{Im}\,p$ = ensemble de vecteurs invariants par $p$ $=\{x\in E/p(x)=x\}=\{x\in E/p(x)-x=0_E\}=\mathrm{Ker}(p-id_E)$

Ici, l'ensemble des vecteurs propres associé à 1 est $F\setminus\{0_E\}$
et l'ensemble des vecteurs propres associé à 0 est $G\setminus\{0_E\}$

**Exemple 1.3.1 :**
a) $h:E\to E$, $x\mapsto Kx$
Soit $\lambda$ une valeur propre de $h$. Soit $x$ un vecteur propre ($x\ne 0_E$) associé à $\lambda$.
Alors $h(x)=\lambda x$ donc $hx=\lambda x$ donc $(K-\lambda)x=0_E$ (avec $x\ne 0_E$) donc $K-\lambda=0$ donc $K=\lambda$
on a : $\mathrm{Sp}(u)\subset\{K\}$
• Réciproquement : on cherche des vecteurs $x\ne 0_E$ tq : $u(x)=Kx$ (1)
or n'importe quel vecteur $x$ de $E$ vérifie (1). donc $\mathrm{Sp}(u)=\{K\}$
• Sev propre associé à $K$ : $E_K(h)$, alors $E_K(h)=E$

b) $p:E\to E$, $x\mapsto x_F$ ($x=x_F+x_G$)
Soit $\lambda$ valeur propre de $p$. Soit $x$ un vecteur propre associé à $\lambda$ $(x\ne 0_E)$.
Alors $p(x)=\lambda x$
Alors $p(p(x))=p(\lambda x)$ or $p\circ p=p$ (caractérisation d'un projecteur)
Alors $p(x)=\lambda p(x)$ alors $\lambda x=\lambda x\times\lambda x$
Alors $(\lambda-\lambda^2)x=0_E$ (avec $x\ne 0_E$ ; $\lambda-\lambda^2=\lambda(1-\lambda)$) alors $\lambda=0$ ou $\lambda=1$ donc $\mathrm{Sp}(u)\subset\{0;1\}$
Réciproquement : voir exemple 1.1.1
• $\forall x\in F,\ p(x)=\lambda x$ ; $\forall x\in G,\ p(x)=0x$ • $E_0(p)=G$, $E_1(p)=F$
donc $\mathrm{Sp}(p)=\{0;1\}$, $E_0(p)=G$, $E_1(p)=F$

## L1 p. 20
c) $s:E\to E$, $x\mapsto x_F-x_G$ ($x=x_F+x_G$)
Soit $\lambda$ valeur propre de $s$. Soit $x$ un vecteur propre associé à $\lambda$ $(x\ne 0_E)$.
Alors $s(x)=\lambda x$
Alors $\underbrace{s(s(x))}_{=x}=s(\lambda x)=\lambda s(x)=\lambda\,\lambda x$ car $s\circ s=id_E$
Réciproquement : Comme $\forall x\in F,\ s(x)=x$ ↳ $1\in\mathrm{Sp}(s)$, $E_1(s)=F$
$\forall x\in G,\ s(x)=-x$ ↳ $-1\in\mathrm{Sp}(s)$, $E_{-1}(s)=G$
$\mathrm{Sp}(s)=\{-1;1\}$

**Exemple 1.3.2 :**
$E=C^\infty(\mathbb{R};\mathbb{R})$, $d:E\to E$, $f\mapsto d(f)=f'$
Soit $\lambda$ une valeur propre de $d$. Soit $f$ un vecteur propre associé à $\lambda$ $(f\ne 0_E)$.
Alors $d(f)=\lambda f=f'$ donc $f'=\lambda f$
$f$ est solu° de l'équation différentielle : $y'=\lambda y\iff y'-\lambda y=0$
on a solution : $t\mapsto Ce^{\lambda t}$ avec $C\in\mathbb{R}$. choisissons par exemple $f:t\mapsto e^{\lambda t}$
donc tous les réels sont candidats pour être valeur propre
Réciproquement : Soit $\lambda\in\mathbb{R}$. $\lambda$ est valeur propre de $d$ parce qu'on peut trouver la fonction $f:t\mapsto e^{\lambda t}$ qui vérifie $d(f)=\lambda f$ donc $\mathbb{R}\subset\mathrm{Sp}(d)$ donc $\mathrm{Sp}(d)=\mathbb{R}$
• Soit $\lambda\in\mathbb{R}$
$f\in E_\lambda(d)\iff d(f)=\lambda f\iff f'=\lambda f$
$\iff f:t\mapsto Ce^{\lambda t}$ avec $C\in\mathbb{R}$
$\iff f\in\mathrm{Vect}(t\mapsto e^{\lambda t})$
donc $E_\lambda(d)=\mathrm{Vect}(t\mapsto e^{\lambda t})$ et $E_\lambda(d)=1$

**Exemple 1.3.3 :**
$E=\mathbb{R}[X]$, $D:E\to E$, $P\mapsto D(P)=P'$
méthode 1 : utiliser l'exemple 1.3.2 en cherchant les fonctions polynomiales
seul $\lambda=0$ donne $E_0(D)=\mathrm{Vect}(1)=\mathbb{R}_0[X]$, $\mathrm{Sp}(D)=\{0\}$
méthode 2 : $D(P)=\lambda P\iff P'=\lambda P$, $P\ne 0$
Si $n=0$ : $P$ = constante ($\ne 0$), (1) $\iff 0=\lambda\,$constante (constante $\ne 0$) $\iff\lambda=0$
Si $n\ge 1$ : $\deg P'=\deg(\lambda P)$ donc $n-1=\begin{cases}n&\text{si }\lambda\ne 0\\-\infty&\text{si }\lambda=0\end{cases}$
méthode 3 : $P=\sum_{k=0}^{n}a_kX^k$ avec $a_n\ne 0$
si $n\ne 0$ :
$P'=\sum_{k=0}^{n-1}(k+1)a_{k+1}X^k=\sum_{k=1}^{n}ka_kX^{k-1}$
$D(P)=\lambda P\iff P'=\lambda P\iff\sum_{k=0}^{n-1}(k+1)a_{k+1}X^k=\sum_{k=0}^{n}\lambda a_kX^k$
$\iff\begin{cases}k=0&a_1=\lambda a_0\\k=1&2a_2=\lambda a_1\\k=n-1&na_n=\lambda a_{n-1}\\k=n&0=\lambda a_n\end{cases}$

## L1 p. 21
$\iff\begin{cases}\lambda=0\\na_n=0\quad(\text{annotation : }\ne 0)\\2a_2=0\\a_1=0\end{cases}\iff\lambda=0$ et $\deg(P)=0\iff\lambda=0$ et $P=a_0$

**Exemple 1.4.1 :**
$f:\mathbb{R}^3\to\mathbb{R}^3$, $\begin{pmatrix}x\\y\\z\end{pmatrix}\mapsto\begin{pmatrix}2x\\x+3y+z\\2x+8y+z\end{pmatrix}$
Base canonique de $\mathbb{R}^3$ : $B_0=(e_1,e_2,e_3)$
Notons $M=\mathrm{Mat}_{B_0}(f)=\begin{pmatrix}2&0&0\\1&3&1\\2&8&1\end{pmatrix}$
polynôme caractéristique de $u$ : $\chi_f(X)=\det(Xid_E-f)=\det(XI_3-M)$
or $XI_3-M=\begin{pmatrix}X-2&0&0\\-1&X-3&-1\\-2&-8&X-1\end{pmatrix}$
donc $\det(XI_3-M)=(X-2)\begin{vmatrix}X-3&-1\\-8&X-1\end{vmatrix}=(X-2)[(X-1)(X-3)-8]=(X-2)[X^2-4X-5]$
donc $\chi_u(X)=(X-2)(X-5)(X+1)=(X-2)(X-5)(X+1)$

**Exemple 1.4.2 :**
$g:\mathbb{R}^3\to\mathbb{R}^3$, $(x;y;z)\mapsto(-y+z;x-z;z)$
Soit $M=\mathrm{Mat}_{B_0}(g)=\begin{pmatrix}0&-1&1\\1&0&-1\\0&0&1\end{pmatrix}$
$XI_3-M=\begin{pmatrix}X&1&-1\\-1&X&1\\0&0&X-1\end{pmatrix}$
donc $\det(XI_3-M)\underset{\text{dvp }L_3}{=}(X-1)\begin{vmatrix}X&1\\-1&X\end{vmatrix}=(X-1)[X^2+1]=(X-1)(X+i)(X-i)$
donc $\chi_u(X)=(X-1)(X+i)(X-i)$
le degré du polynôme caractéristique → taille de la matrice

## L2 p. 1
MATHÉMATIQUES 2026 – 2027

# 6 — Réduction d'endomorphismes (1)

« Les chaussures sont un instrument pour marcher, les maths sont un instrument pour penser. On peut marcher sans chaussures, mais on va moins loin. » Jean-Marie Souriau (1995)

**Plan de cours**
- I Éléments propres d'un endomorphisme ..... 2
- II Diagonalisation d'un endomorphisme ..... 6
- III Trigonalisation d'un endomorphisme ..... 9
- IV Endomorphismes nilpotents ..... 11
- V Applications classiques de la réduction ..... 12

♦ **Introduction** – Étant donné un endomorphisme $u$ d'un $\mathbb K$-espace vectoriel $E$ de dimension finie $n$, on cherche à déterminer une représentation matricielle de $u$ de la forme la plus simple possible pour répondre à des objectifs aussi variés que le calcul des puissances successives, la résolution de systèmes différentiels linéaires, la résolution d'équations matricielles, la recherche du commutant...

Réduire l'endomorphisme $u$ revient au fond à identifier au sein d'une classe de similitude de $\mathcal M_n(\mathbb K)$ donnée (l'ensemble des matrices représentatives de $u$) le ou les représentants les plus adaptés à ces objectifs. Pour y parvenir, il nous faudra « casser » l'espace $E$ en somme directe de sous-espaces stables par $u$. En effet, dans une base adaptée, la matrice obtenue sera diagonale par blocs. Nous serons donc amenés à comprendre comment déterminer de tels sous-espaces et, s'ils existent, sous quelles conditions obtenir des blocs triangulaires, voire diagonaux.

[FIGURE p.1 : portrait photographique de Camille Jordan, légende « Camille Jordan » avec note 1]

Dans un premier temps, et parce que la forme diagonale est de loin la plus avantageuse, faisons l'hypothèse qu'il existe une base $\mathcal B=(e_1,\dots,e_n)$ qui *diagonalise* $u$, c'est-à-dire pour laquelle la matrice associée est diagonale :
$$\mathrm{Mat}_{\mathcal B}(u)=\begin{bmatrix}\lambda_1&&\\&\ddots&\\&&\lambda_n\end{bmatrix}\quad\text{où}\quad\lambda_1,\dots,\lambda_n\in\mathbb K$$

Nécessairement, $u(e_i)=\lambda_i e_i$ pour tout $i\in[\![1,n]\!]$. En d'autres termes, $e_i\in\mathrm{Ker}(u-\lambda_i\mathrm{id}_E)$. De plus, puisque $\mathcal B$ est une base, de tels vecteurs $e_i$ ne peuvent être nuls : les applications $u-\lambda_i\mathrm{id}_E$ ne sont pas injectives, donc non bijectives. Bref, $\det(u-\lambda_i\mathrm{id}_E)=0$ ! En conclusion, si une telle base existe, les coefficients de la matrice diagonale sont à chercher parmi les valeurs de $\lambda$ pour lesquelles $\det(u-\lambda\mathrm{id}_E)=0$.

Réciproquement, connaissant de telles valeurs $\lambda$, est-on en mesure de construire une base de diagonalisation ? Formulé autrement, peut-on décomposer $E$ en somme directe de sous-espaces stables sur chacun desquels $u$ va agir telle une homothétie ? La réponse sera hélas négative pour des endomorphismes ne respectant pas certains critères, comme par exemple les endomorphismes nilpotents. La diagonalisation d'un endomorphisme ou d'une matrice ne constitue pas en ce sens une réduction « universelle ».

Ce premier chapitre consacré à la réduction vise à énoncer des premiers critères simples de diagonalisabilité et de trigonalisabilité. Il sera complété d'un deuxième opus où nous verrons comment les polynômes d'endomorphismes peuvent être efficacement mis au service de la réduction.

1. Camille Jordan (1838 – 1922), un des grands contributeurs à la théorie de la réduction.

## L2 p. 2
2                                       Chap. 6 Réduction d’endomorphismes (1)


          I | Éléments propres d’un endomorphisme
Soient E un K-espace vectoriel, K désignant sauf mention contraire R ou C, et u un endomorphisme de E .

A – Valeurs propres, vecteurs propres et sous-espaces propres

    Définition 6.1 : Valeur propre, vecteur propre
      • On dit que λ ∈ K est une valeur propre de u s’il existe un vecteur x non nul de E tel que u (x ) = λx .
      • On dit alors que x est un vecteur propre de u associé à la valeur propre λ.
      • On appelle éléments propres de u les valeurs et vecteurs propres de u .
      • Lorsque E est de dimension finie, on appelle spectre de u l’ensemble des valeurs propres de u dans K.
        Il sera par la suite noté Sp(u ).

Quelques remarques en vrac :
    • Un vecteur propre n’est jamais nul ! (sinon, tout scalaire serait valeur propre)
    • En dimension finie, en notant M la matrice de u dans une base B donnée, x est un vecteur propre de u
      associé à la valeur propre λ ssi M X = λX avec X le vecteur coordonnées de x dans B. On dira que X est
      un vecteur propre de M associé à la valeur propre λ.
    • x est un vecteur propre de u si et seulement si la droite Vect(x ) est stable par u.
Considérons maintenant un scalaire λ et un vecteur x .

                          u (x ) = λx    ⇐⇒      (u − λidE )(x ) = 0E     ⇐⇒      x ∈ Ker(u − λidE )

Comme x est non nul, cela revient à dire que Ker(u − λidE ) ̸= {0E }, c’est-à-dire que u − λidE n’est pas injective.
En particulier, 0 est valeur propre de u si et seulement si u n’est pas injective.

    Définition 6.2 : Sous-espace propre
    Soit λ une valeur propre de u . On appelle sous-espace propre associé à λ l’ensemble Eλ (u ) = Ker(u −λidE ).

Eλ (u ) est un sous-espace vectoriel en tant que noyau d’endomorphisme. Si λ ∉ Sp(u ), alors Eλ (u ) = {0E }.

Exercice 1
  Déterminer les éléments propres d’une homothétie, d’un projecteur et d’une symétrie vectorielle.

    Proposition 6.3
    Soient u , v ∈ L (E ) tels que u ◦ v = v ◦ u . Alors tout sous-espace propre de u est stable par v .


Démonstration
  Soit λ ∈ Sp(u). Pour tout x ∈ Eλ (u ), u (x ) = λx , d’où u (v (x )) = v (u (x )) = λv (x ). Ainsi v (x ) ∈ Eλ (u ).      ■

Lorsque deux endomorphismes u et v commutent, on pourra introduire l’endomorphisme induit par v sur
Eλ (u ). Cette idée, riche de conséquences, sera développée ultérieurement.
Dans la preuve précédente, on notera qu’il n’est pas acquis que v (x ) soit un vecteur propre de u : il se pourrait
que v (x ) = 0E .

    Proposition 6.4
    Deux sous-espaces propres associés à des valeurs propres distinctes sont en somme directe.
    Autrement dit, si λ ̸= µ, alors Ker(u − λidE ) ∩ Ker(u − µidE ) = {0E }.


Démonstration
  Si λ ̸= µ et x ∈ Eλ (u ) ∩ Eµ (u ), u (x ) = λx = µx . Donc (λ − µ)x = 0E et même x = 0E puisque λ ̸= µ.                  ■

On généralise aisément ce résultat.


© Mickaël PROST                                                                                                Année 2026/2027

## L2 p. 3
Partie I – Éléments propres d’un endomorphisme                                        3


   Théorème 6.5
  La somme de sous-espaces propres associés à des valeurs propres deux à deux distinctes est directe.


Démonstration
  Montrons par récurrence sur p ∈ N∗ que la somme de p sous-espaces propres d’un endomorphisme u
  associés à des valeurs propres distinctes est directe.
    (i) Initialisation – Il n’y a rien à démontrer pour p = 1 ; le résultat vient d’être démontré pour p = 2.
   (ii) Hérédité – Supposons la propriété établie pour p sous-espaces propres. Montrons qu’elle est encore
        vraie pour p + 1 sous-espaces propres. Considérons pour cela λ1 , . . ., λp +1 valeurs propres deux à deux
        distinctes et (e1 , . . . , ep +1 ) ∈ Eλ1 × . . . × Eλp +1 vecteurs propres associés tels que :

                                                     e1 + · · · + ep + ep +1 = 0 (∗)

        Ce qui nous donne, en appliquant u :

                                               λ1 e1 + · · · + λp ep + λp +1 ep +1 = 0 (∗∗)

        Multiplions (∗) par λp +1 et soustrayons l’équation obtenue à (∗∗) :

                                               (λ1 − λp +1 )e1 + · · · + (λp − λp +1 )ep = 0

        L’hypothèse de récurrence conduit alors à (λ1 − λp +1 )e1 = (λ2 − λp +1 )e2 = · · · = (λp − λp +1 )ep = 0E .
        Ce qui, compte tenu du fait que les valeurs propres sont distinctes, donne e1 = · · · = ep = 0E .
        En reportant dans l’équation initiale, il vient également ep +1 = 0E .                                         ■

   Corollaire 6.6
  Toute famille de vecteurs propres associés à des valeurs propres distinctes est libre.


Démonstration
  La concaténation de familles libres d’espaces en somme directe est libre. Il suffit alors de considérer pour
  chaque sous-espace propre une famille (ek ) à un seul élément (non nul puisque c’est un vecteur propre). ■

   Corollaire 6.7
  En dimension finie, un endomorphisme ne peut admettre plus de n = dim(E ) valeurs propres.

Démonstration
  Une famille libre ne peut contenir plus de dim(E ) vecteurs.                                                         ■

En dimension infinie, il peut cependant exister une infinité de valeurs propres.

Exemple 1
  Soit ϕ : R[X ] → R[X ] définie par ϕ(P ) = P ′ . Déterminons les éléments propres de ϕ.

                                   ∃P ̸= 0̃,     ϕ(P ) = λP      ⇐⇒      ∃P ̸= 0̃,   λP = P ′

  Pour des questions de degré, seul 0 est valeur propre et E0 (ϕ) = Ker ϕ = R0 [X ] = Vect(1).

Exemple 2
  Soit ψ : C ∞ (R) → C ∞ (R) définie par ψ(f ) = f ′ . Déterminons les éléments propres de ψ.

                                   ∃ f ̸= 0,     ψ(f ) = λf      ⇐⇒      ∃f ̸= 0,    λf = f ′

  Aucune condition ne porte sur λ et nécessairement, f = x 7→ C eλx avec C ∈ R.
  Ainsi, tout réel λ est valeur propre de ψ et Eλ (ψ) = Ker(ϕ − λidE ) = {x 7→ C eλx | C ∈ R} = Vect(x 7→ eλx ).
  On en déduit à cette occasion que la famille (x 7→ eλx )λ∈R est libre. À retenir : identifier une famille de
  vecteurs comme une famille de vecteurs propres peut s’avérer efficace pour justifier la liberté de la famille.

Année 2026/2027                                                                                 Lycée Louis-le-Grand – MP

## L2 p. 7
**Exemples**
$\mathrm{id}_E$ est diagonalisable ; un projecteur est diagonalisable.

**Définition 6.20 : Diagonalisabilité d'une matrice**
Par analogie, une matrice est dite diagonalisable si elle est semblable à une matrice diagonale.

**Rappel** : Deux matrices semblables ont même trace, même déterminant et même polynôme caractéristique donc mêmes valeurs propres.

Attention, une matrice (ou un endomorphisme) n'est pas toujours diagonalisable ! De plus, l'ensemble des matrices (ou des endomorphismes) diagonalisables n'est pas stable par addition, ni par composition.

**Exemple**
Soit $M=\begin{bmatrix}0&1\\0&0\end{bmatrix}$. Clairement, $\mathrm{Sp}(M)=\{0\}$. Si $M$ était diagonalisable, $M=P\times\begin{bmatrix}0&0\\0&0\end{bmatrix}\times P^{-1}=\begin{bmatrix}0&0\\0&0\end{bmatrix}$. Absurde !
Remarquons par ailleurs que $E_0(M)=\mathrm{Vect}\left(\begin{bmatrix}1\\0\end{bmatrix}\right)$.

À quelle condition un endomorphisme est-il diagonalisable ? De façon grossière, il faut et il suffit qu'il admette *suffisamment* de vecteurs propres pour pouvoir former une base de $E$ et ainsi construire une matrice diagonale. C'est exactement ce qu'expriment les théorèmes suivants. Mais rappelons auparavant que :
$$\begin{aligned}E=\bigoplus_{i=1}^pF_i&\overset{\text{déf.}}{\iff}\forall x\in E\quad\exists!(x_1,\dots,x_p)\in F_1\times\cdots\times F_p\quad x=x_1+\cdots+x_p\\&\overset{\text{prop}}{\iff}\text{la concaténation de bases de }F_1,\dots,F_p\text{ est une base de }E\\&\overset{\text{prop}}{\iff}\sum_{i=1}^pF_i\text{ est directe et }\dim(E)=\sum_{i=1}^p\dim(F_i)\end{aligned}$$

**Théorème 6.21 : Condition nécessaire et suffisante de diagonalisabilité (1)**
L'endomorphisme $u$ est diagonalisable si et seulement si $E=\bigoplus_{\lambda\in\mathrm{Sp}(u)}E_\lambda$.

**Démonstration**
Raisonnons par double implication :
- [$\Longleftarrow$] Soit $(e_1,\dots,e_n)$ une base de $E$ obtenue par concaténation de bases des sous-espaces $E_\lambda$. Par définition, $u(e_i)=\lambda_ie_i$ donc la matrice représentative de $u$ dans cette base est diagonale.
- [$\Longrightarrow$] Réciproquement, si $(e_1,\dots,e_n)$ est une base de vecteurs propres de $u$, tout vecteur de $E$ s'écrit bien comme combinaison linéaire d'éléments des sous-espaces propres $E_{\lambda_i}$. Par ailleurs, cette décomposition est unique puisque ces sous-espaces sont en somme directe (cf. section I). $\blacksquare$

**Corollaire 6.22**
L'endomorphisme $u$ est diagonalisable si et seulement si $\dim(E)=\sum_{\lambda\in\mathrm{Sp}(u)}\dim(E_\lambda)$.

**Théorème 6.23 : Condition nécessaire et suffisante de diagonalisabilité (2)**
L'endomorphisme $u$ est diagonalisable ssi $\chi_u$ est scindé **et** pour tout $\lambda\in\mathrm{Sp}(u)$, $\dim E_\lambda=m(\lambda)$.

## L3 p. 1
Maths en PT* — Année 2026 - 2027

Chapitre n°7

Réduction d’endomorphismes

Table des matières
1 Éléments propres d’un endomorphisme — 1
  1.1 Valeurs propres, vecteurs propres et espaces propres — 1
  1.2 Recherche des éléments propres en dimension finie — 2
2 Réduction d’un endomorphisme — 4
  2.1 Diagonalisation d’un endomorphisme — 4
  2.2 Trigonalisation d’un endomorphisme — 7

Dans ce chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $E$ est un $\mathbb{K}$-espace vectoriel et $f$ un endomorphisme de $E$.

1 Éléments propres d’un endomorphisme
1.1 Valeurs propres, vecteurs propres et espaces propres

Théorème 1. Soit $u$ un vecteur **non nul** de $E$.
La droite $D = Vect(u)$ est stable par $f$ ssi il existe un scalaire $\lambda$ tel que $f(u) = \lambda u$.

Définition 1. (valeur propre et vecteur propre)
1. Un scalaire $\lambda$ de $\mathbb{K}$ est appelé valeur propre de $f$
   ssi il existe un vecteur **non nul** $u$ de $E$ tel que $f(u) = \lambda u$.
2. Un vecteur **non nul** $u$ de $E$ est appelé vecteur propre de $f$
   ssi il existe un scalaire $\lambda$ de $\mathbb{K}$ tel que $f(u) = \lambda u$.
   Dans ce cas, on dit que $u$ est un vecteur propre de $f$ associé à la valeur propre $\lambda$.

Exercice 1. Soit $f \in \mathscr{L}(E)$ admettant une valeur propre $\lambda$.
1. Montrer que $\lambda^2$ est valeur propre de $f^2$.
2. Si, de plus, $f^2 = 3f - 2id_E$, montrer que $\lambda \in \{1, 2\}$.

Lycée Jean Perrin — Page 1/8 — Marseille

## L3 p. 2
Définition 2. (sous-espace propre) Soit $\lambda$ une valeur propre de $f$.
On appelle sous-espace propre de $f$ associé à la valeur propre $\lambda$, le s.e.v. de $E$ défini par
$$E_\lambda(f) = Ker(\lambda id_E - f) = \{u \in E \mid f(u) = \lambda u\}.$$

Remarque : $\lambda$ est valeur propre de $f$ ssi $\mathrm{Ker}(\lambda \mathrm{id}_E - f) \neq \{0_E\}$ ssi $\lambda \mathrm{id}_E - f$ n’est pas injectif.

Cas particuliers : $E_0(f) = \mathrm{Ker}(f)$, $E_{-1}(f) = \mathrm{Ker}(\mathrm{id}_E + f)$, $E_1(f) = \mathrm{Ker}(\mathrm{id}_E - f)$.

Exercice 2. Déterminer les valeurs propres et sous-espaces propres de $f : P \in \mathbb{K}[X] \longmapsto XP'$.

Théorème 2. (somme de sous-espaces propres) Une somme finie de sous-espaces propres de $f$ associés à des valeurs propres deux à deux **distinctes** est directe.

Corollaire 1. (famille de vecteurs propres) Toute famille de vecteurs propres de $f$ associés à des valeurs propres deux à deux **distinctes** est libre.

Exercice 3. Soit $f_i : x \longmapsto e^{\lambda_i x}$, avec $\lambda_1 < \lambda_2 < \cdots < \lambda_n$.
En considérant l’application $D : f \in \mathscr{C}^\infty(\mathbb{R}) \longmapsto f'$, montrer que $(f_1, \ldots, f_n)$ est libre.

**Pour tout ce qui suit, $E$ est un $\mathbb{K}$-espace vectoriel de dimension finie $n = \dim(E) \geq 1$.**

1.2 Recherche des éléments propres en dimension finie

Théorème 3. (et définition - polynôme caractéristique)
La fonction $x \longmapsto \det(x id_E - f)$ est polynomiale, unitaire, de degré $n = \dim(E)$.
On appelle polynôme caractéristique de $f$ le polynôme $\chi_f(X) = \det(X id_E - f)$.

Cas particulier : Si $\dim(E) = 2$ alors $\chi_f(X) = X^2 - \mathrm{tr}(f)X + \det(f)$.

Lycée Jean Perrin — Page 2/8 — Marseille

## L3 p. 3
Théorème 4. (et définition - racines du polynôme caractéristique)
On appelle spectre de $f$ l’ensemble des valeurs propres de $f$ dans $\mathbb{K}$, noté $Sp(f)$.
Les valeurs propres de $f$ sont les racines du polynôme caractéristique de $f$ :
$$\lambda \in Sp(f) \iff \chi_f(\lambda) = \det(\lambda id_E - f) = 0.$$
On appelle multiplicité d’une valeur propre $\lambda$ de $f$, sa multiplicité comme racine de $\chi_f(X)$.

Remarque : $\lambda \in \mathrm{Sp}(f)$ est de multiplicité $m_\lambda$ ssi $\chi_f(X) = (X - \lambda)^{m_\lambda} Q(X)$, $Q \in \mathbb{K}[X]$ et $Q(\lambda) \neq 0$.
Si $\mathbb{K} = \mathbb{C}$, $f$ possède exactement $n = \dim(E)$ valeurs propres (complexes) comptées avec multiplicité :
$$\chi_f(X) = \prod_{\lambda \in \mathrm{Sp}(f)} (X - \lambda)^{m_\lambda} \text{ est scindé et } \sum_{\lambda \in \mathrm{Sp}(f)} m_\lambda = \deg(\chi_f(X)) = n.$$
Si $\mathbb{K} = \mathbb{R}$, $f$ possède $m \leq n = \dim(E)$ valeurs propres (réelles) comptées avec multiplicité.

Propriété 1. (de la multiplicité d’une valeur propre)
Si $\lambda \in Sp(f)$ est de multiplicité $m_\lambda$ alors on a : $1 \leq \dim(E_\lambda(f)) \leq m_\lambda$.
En particulier, si $\lambda$ est une valeur propre **simple** de $f$ alors on a : $\dim(E_\lambda(f)) = 1$.

Définition 3. (éléments propres d’une matrice carrée) Soit $A \in \mathscr{M}_n(\mathbb{K})$.
1. $\lambda \in \mathbb{K}$ est une valeur propre de $A$ ssi il existe $X \in \mathbb{K}^n$ **non nul** tel que $AX = \lambda X$.
   Dans ce cas, on dit que $X$ est un vecteur propre de $A$ associé à la valeur propre $\lambda$.
2. Le spectre de $A$ est l’ensemble des valeurs propres de $A$ dans $\mathbb{K}$, noté $Sp(A)$.
   Le sous-espace propre de $A$ associé à $\lambda \in Sp(A)$ est le s.e.v. $E_\lambda(A) = Ker(\lambda I_n - A)$.
3. Le polynôme caractéristique de $A$ est le polynôme $\chi_A(X) = \det(X I_n - A) \in \mathbb{K}[X]$.
   La multiplicité de $\lambda \in Sp(A)$ est sa multiplicité comme racine de $\chi_A(X)$.

Remarque : Les éléments propres et le polynôme caractéristique de $A$ sont ceux de l’endomorphisme $f$ de $\mathbb{K}^n$ canoniquement associé à $A$. Ils vérifient les résultats précédents et, si $\lambda \in \mathrm{Sp}(A)$, par le théorème du rang, on a (encadré) :
$$\dim(E_\lambda(A)) = n - \mathrm{rg}(\lambda I_n - A).$$

Lycée Jean Perrin — Page 3/8 — Marseille

## L3 p. 5
Application : (cas des homothéties, projecteurs et symétries vectorielles, à savoir)

• Toute base $\mathscr{B}$ de $E$ est une base de diagonalisation de l’homothétie $h_\lambda$ :
$$\mathrm{Mat}_{\mathscr{B}}(h_\lambda) = \lambda I_n = \mathrm{diag}(\lambda, \cdots, \lambda) \quad\text{et}\quad \chi_{h_\lambda}(X) = (X - \lambda)^n,$$
donc $\mathrm{Sp}(h_\lambda) = \{\lambda\}$, $E_\lambda(h_\lambda) = E$ et $m_\lambda = n = \dim(E)$.

• Si $\mathscr{B}$ est une base adaptée à la décomposition $E = F \oplus G$, $\dim(E) = n$ et $\dim(F) = r$, alors
1. le projecteur $p$ sur $F$ parallèlement à $G$ est diagonalisable dans la base $\mathscr{B}$ et on a :
$$\mathrm{Mat}_{\mathscr{B}}(p) = \mathrm{diag}(\underbrace{1, \cdots, 1}_{r \text{ valeurs}}, \underbrace{0, \cdots, 0}_{n-r \text{ valeurs}}) \quad\text{et}\quad \chi_p(X) = (X - 1)^r X^{n-r},$$
donc $\mathrm{Sp}(p) = \{0, 1\}$, $E_1(p) = F$, $E_0(p) = G$, $m_1 = r = \dim(F)$ et $m_0 = n - r = \dim(G)$ ;
2. la symétrie $s$ par rapport à $F$ parallèlement à $G$ est diagonalisable dans la base $\mathscr{B}$ et on a :
$$\mathrm{Mat}_{\mathscr{B}}(s) = \mathrm{diag}(\underbrace{1, \cdots, 1}_{r \text{ valeurs}}, \underbrace{-1, \cdots, -1}_{n-r \text{ valeurs}}) \quad\text{et}\quad \chi_s(X) = (X - 1)^r (X + 1)^{n-r},$$
donc $\mathrm{Sp}(s) = \{-1, 1\}$, $E_1(s) = F$, $E_{-1}(s) = G$, $m_1 = r = \dim(F)$ et $m_{-1} = n - r = \dim(G)$.

Exercice 6. Soit $A \in \mathscr{M}_n(\mathbb{R})$ de trace **non nulle**. Pour $M \in \mathscr{M}_n(\mathbb{R})$, $u(M) = tr(M)A - tr(A)M$.
Montrer que $u \in \mathscr{L}(\mathscr{M}_n(\mathbb{R}))$, déterminer ses éléments propres et justifier que $u$ est diagonalisable.

Théorème 5. (conditions nécessaires et suffisantes de diagonalisabilité)
Si $f$ admet exactement $k$ valeurs propres distinctes $\lambda_1, \cdots, \lambda_k$, alors on a :
$f$ est diagonalisable ssi $E = E_{\lambda_1}(f) \oplus \cdots \oplus E_{\lambda_k}(f)$
ssi $\dim(E) = \dim(E_{\lambda_1}(f)) + \cdots + \dim(E_{\lambda_k}(f))$
ssi $\chi_f(X)$ est scindé et $\forall i \in [\![1, k]\!]$, $\dim(E_{\lambda_i}(f)) = m_{\lambda_i}$.

Corollaire 2. (condition nécessaire de diagonalisabilité)
Si $f$ est diagonalisable alors $\chi_f(X)$ est scindé (produit de polynômes de degré 1).
Autrement dit, si $\chi_f(X)$ n’est pas scindé alors $f$ n’est pas diagonalisable.

Lycée Jean Perrin — Page 5/8 — Marseille

## L4 p. 1
# Valeurs propres, vecteurs propres

Dans ce chapitre, nous allons définir et étudier les valeurs propres et les vecteurs propres d’une matrice. Ce chapitre peut être vu comme un cours minimal pour comprendre la diagonalisation ou comme une introduction à la théorie de la réduction des endomorphismes.

**Notations.**
$\mathbb{K}$ est un corps. Dans les exemples de ce chapitre, $\mathbb{K}$ sera $\mathbb{R}$ ou $\mathbb{C}$. Les matrices seront des éléments de $M_n(\mathbb{K})$, c’est-à-dire des matrices carrées, de taille $n\times n$, à coefficients dans $\mathbb{K}$.

## 1. Valeurs propres et vecteurs propres

### 1.1. Motivation
Voici deux transformations simples définies par une matrice :

1. $$h : \begin{pmatrix}x\\y\end{pmatrix} \mapsto \begin{pmatrix}2&0\\0&2\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix} = \begin{pmatrix}2x\\2y\end{pmatrix}$$
L’application $h$ est une homothétie de $\mathbb{R}^2$ (centrée à l’origine). Si $D$ est une droite passant par l’origine, alors elle est globalement invariante par cette transformation, c’est-à-dire si $P\in D$ alors $h(P)\in D$ (mais on n’a pas $h(P)=P$). On retient ici que n’importe quel vecteur $\binom{x}{y}$ est envoyé sur son double $2\binom{x}{y}$.

2. $$k : \begin{pmatrix}x\\y\end{pmatrix} \mapsto \begin{pmatrix}2&0\\0&3\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix} = \begin{pmatrix}2x\\3y\end{pmatrix}$$
L’application $k$ n’est plus une homothétie. Cependant l’axe $(Ox)$ est globalement invariant par $k$ ; de même, l’axe $(Oy)$ est globalement invariant. On retient qu’un vecteur du type $\binom{x}{0}$ est envoyé sur son double $2\binom{x}{0}$, alors qu’un vecteur du type $\binom{0}{y}$ est envoyé sur son triple $3\binom{0}{y}$.

Pour une matrice quelconque, il s’agit de voir comment on se ramène à ces situations géométriques simples. C’est ce qui nous amène à la notion de vecteurs propres et valeurs propres.

### 1.2. Définitions

**Définition 1.**
Soit $A\in M_n(\mathbb{K})$.
- $\lambda$ est dite **valeur propre** de la matrice $A$ s’il existe un vecteur non nul $X\in\mathbb{K}^n$ tel que $$\boxed{AX=\lambda X.}$$
- Le vecteur $X$ est alors appelé **vecteur propre** de $A$ associé à la valeur propre $\lambda$.

## L4 p. 4
### 1.5. Les vecteurs propres forment une famille libre

**Théorème 1.**
Soit $A\in M_n(\mathbb{K})$. Soient $\lambda_1,\lambda_2,\dots,\lambda_r$ des valeurs propres distinctes de $A$, et soit $X_i$ un vecteur propre associé à $\lambda_i$ (pour $1\leqslant i\leqslant r$). Alors les vecteurs $X_1,X_2,\dots,X_r$ sont linéairement indépendants.

*Démonstration.* Raisonnons par récurrence sur $r$, le nombre de valeurs propres.
- **Initialisation.** Pour $r=1$, la famille constituée du seul vecteur $\{X_1\}$ est toujours une famille libre, car $X_1$ est non nul.
- **Hérédité.** Supposons que $X_1,X_2,\dots,X_{r-1}$ soient des vecteurs propres linéairement indépendants (où $r\geqslant2$ est fixé). Soit $\lambda_r$ une autre valeur propre, et soit $X_r$ un vecteur propre associé. Soient $\alpha_1,\alpha_2,\dots,\alpha_{r-1},\alpha_r\in\mathbb{K}$ tels que
  $$\alpha_1X_1+\alpha_2X_2+\cdots+\alpha_{r-1}X_{r-1}+\alpha_rX_r=0.\qquad(1)$$
  Ainsi
  $$A\big(\alpha_1X_1+\alpha_2X_2+\cdots+\alpha_{r-1}X_{r-1}+\alpha_rX_r\big)=0$$
  donc
  $$\alpha_1AX_1+\alpha_2AX_2+\cdots+\alpha_{r-1}AX_{r-1}+\alpha_rAX_r=0.$$
  Comme les $X_i$ sont des vecteurs propres, alors
  $$\alpha_1\lambda_1X_1+\alpha_2\lambda_2X_2+\cdots+\alpha_{r-1}\lambda_{r-1}X_{r-1}+\alpha_r\lambda_rX_r=0.\qquad(2)$$
  À partir des équations (1) et (2), on calcule l’expression $(2)-\lambda_r(1)$ :
  $$\alpha_1(\lambda_1-\lambda_r)X_1+\alpha_2(\lambda_2-\lambda_r)X_2+\cdots+\alpha_{r-1}(\lambda_{r-1}-\lambda_r)X_{r-1}=0\qquad(3)$$
  (le vecteur $X_r$ n’apparaît plus dans cette identité). Comme la famille $\{X_1,X_2,\dots,X_{r-1}\}$ est une famille libre, alors la combinaison linéaire nulle (3) implique que tous ses coefficients sont nuls :
  $$\alpha_1(\lambda_1-\lambda_r)=0\quad\alpha_2(\lambda_2-\lambda_r)=0\quad\cdots\quad\alpha_{r-1}(\lambda_{r-1}-\lambda_r)=0$$
  Mais comme les valeurs propres sont distinctes alors $\lambda_i-\lambda_r\neq0$ (pour $i=1,\dots,r-1$). Ainsi
  $$\alpha_1=0\quad\alpha_2=0\quad\cdots\quad\alpha_{r-1}=0.$$
  En se souvenant qu’un vecteur propre n’est pas le vecteur nul, alors l’équation (1) implique en plus
  $$\alpha_r=0.$$
  Bilan : on vient de prouver que la famille $\{X_1,X_2,\dots,X_r\}$ est une famille libre.
- **Conclusion.** Par le principe de récurrence, des vecteurs propres associés à des valeurs propres distinctes sont linéairement indépendants. $\square$

**Mini-exercices.**
1. Soit $A=\begin{pmatrix}2&5\\3&4\end{pmatrix}$. Montrer que $X_1=\binom{1}{1}$ et $X_2=\binom{5}{-3}$ sont des vecteurs propres de $A$. Quelles sont les valeurs propres associées ? Même question avec $A=\begin{pmatrix}2&-1\\-1&3\end{pmatrix}$, $X_1=\binom{2}{\sqrt5-1}$, $X_2=\binom{2}{-\sqrt5-1}$.
2. Soit $A=\begin{pmatrix}-1&-1&0\\0&-2&0\\-1&0&0\end{pmatrix}$. Montrer que $\lambda_1=-2$, $\lambda_2=-1$ et $\lambda_3=0$ sont valeurs propres de $A$. Pour chaque valeur propre, trouver un vecteur propre associé.
3. Quelles sont les valeurs propres et les vecteurs propres de la matrice identité $I_n$ ? Et de la matrice nulle $0_n$ ?
4. Montrer qu’une matrice $A\in M_n(\mathbb{K})$ a au plus $n$ valeurs propres distinctes (utiliser un résultat du cours).
5. Soit $A=\begin{pmatrix}5&-7&7\\0&5&0\\0&7&-2\end{pmatrix}$. Montrer que les vecteurs $X_1=\begin{pmatrix}3\\-1\\-1\end{pmatrix}$, $X_2=\begin{pmatrix}0\\2\\2\end{pmatrix}$, $X_3=\begin{pmatrix}5\\1\\1\end{pmatrix}$ sont vecteurs propres de $A$. Montrer que $\{X_1,X_2,X_3\}$ *ne forme pas* une famille libre. Est-ce que cela contredit un résultat du

## L5 p. 1
Diagonalisation

La diagonalisation est une opération fondamentale des matrices. Nous allons énoncer des conditions
qui déterminent exactement quand une matrice est diagonalisable. Nous reprenons pas à pas les
notions du chapitre « Valeurs propres, vecteurs propres », mais du point de vue plus théorique des
applications linéaires.

Notations.
Dans ce chapitre, E est un K-espace vectoriel. K est un corps. Dans les exemples de ce chapitre, K
sera R ou C. Sauf mention contraire, E sera de dimension finie.



1. Valeurs propres, vecteurs propres
Commençons par définir les valeurs et les vecteurs propres d’une application linéaire. Il est
important d’avoir d’abord compris le chapitre « Valeurs propres, vecteurs propres » des matrices.


1.1. Définitions
Rappel. f : E → E est appelé un endomorphisme si f est une application linéaire de E dans
lui-même. Autrement dit, pour tout v ∈ E, f (v) ∈ E et, en plus, pour tous u, v ∈ E et tout α ∈ K :
                          f (u + v) = f (u) + f (v)   et   f (αv) = α f (v)

  Définition 1.
  Soit f : E → E un endomorphisme.
   • λ ∈ K est dite valeur propre de l’endomorphisme f s’il existe un vecteur non nul v ∈ E tel
     que
                                                f (v) = λv.

   • Le vecteur v est alors appelé vecteur propre de f , associé à la valeur propre λ.
   • Le spectre de f est l’ensemble des valeurs propres de f . Notation : sp( f ) (ou spK ( f ) si on
     veut préciser le corps de base).

Si v est un vecteur propre alors, pour tout α ∈ K∗ , αv est aussi un vecteur propre.
Ces définitions sont bien sûr compatibles avec celles pour les matrices. Soit A ∈ Mn (K). Soit
f : Kn → Kn l’application linéaire définie par f (v) = Av (où v est considéré comme un vecteur
colonne). Alors les valeurs propres (et les vecteurs propres) de f sont celles de A.

## L5 p. 2
DIAGONALISATION                                                      1. VALEURS PROPRES, VECTEURS PROPRES            2

1.2. Exemples
La principale source d’exemples provient des matrices et nous renvoyons encore une fois au
chapitre « Valeurs propres, vecteurs propres ».
Exemple 1.
Soit f : R3 → R3 définie par
                                                                                
                         f (x, y, z) = − 2x − 2 y + 2z, −3x − y + 3z, −x + y + z .
1. Écriture en terme de matrice. L’application f s’écrit aussi f (X ) = AX avec :
$$X = \begin{pmatrix}x\\y\\z\end{pmatrix} \quad\text{et}\quad A=\begin{pmatrix}-2&-2&2\\-3&-1&3\\-1&1&1\end{pmatrix}$$
2. Le vecteur v1 = (1, 1, 0) est vecteur propre.
    En effet, f (1, 1, 0) = (−4, −4, 0), autrement dit f (v1 ) = −4v1 . Ainsi v1 est un vecteur propre
    associé à la valeur propre λ1 = −4.
    Si on préfère faire les calculs avec les matrices, on considère v1 comme un vecteur colonne et
    on calcule Av1 = −4v1 .
3. λ2 = 2 est valeur propre.
    Pour le prouver, il s’agit de trouver un vecteur non nul dans Ker( f − λ2 idR3 ) pour λ2 = 2. Pour
cela, on calcule A − λ2 I3 :
$$A - 2I_3 = \begin{pmatrix}-4&-2&2\\-3&-3&3\\-1&1&-1\end{pmatrix}$$
    On trouve que v2 = (0, 1, 1) est dans le noyau de A − 2I3 , c’est-à-dire (A − 2I3 )v2 est le vecteur
    nul. En d’autres termes, v2 ∈ Ker( f − λ2 idR3 ), c’est-à-dire f (v2 ) − 2v2 = 0, donc f (v2 ) = 2v2 .
    Bilan : v2 est un vecteur propre associé à la valeur propre λ2 = 2.
4. λ3 = 0 est valeur propre.
    On peut faire juste comme au-dessus et trouver que v3 = (1, 0, 1) vérifie f (v3 ) = (0, 0, 0). Ainsi
    f (v3 ) = 0 · v3 . Bilan : v3 est vecteur propre associé à la valeur propre λ3 = 0.
5. On a trouvé 3 valeurs propres, et il ne peut y en avoir plus car la matrice A est de taille 3 × 3.
   Conclusion : sp( f ) = {−4, 2, 0}.

Exemple 2.
Soit f : Rn → Rn l’application linéaire définie par (x 1 , . . . , x n−1 , x n ) ↦ (x 1 , . . . , x n−1 , 0). Géométri-
quement, f est une projection sur Rn−1 × {0} ⊂ Rn . Notons e1 = (1, 0, 0, . . .), e2 = (0, 1, 0, . . .),. . . ,
en = (0, . . . , 0, 1) les n vecteurs de la base canonique de Rn .
Alors
                         f (e1 ) = e1 f (e2 ) = e2 . . . f (en−1 ) = en−1 et f (en ) = 0.
Ainsi e1 , . . . , en−1 sont des vecteurs propres associés à la valeur propre 1. Et en est un vecteur propre
associé à la valeur propre 0. Conclusion : sp( f ) = {0, 1}.
Voici d’autres exemples plus théoriques.
Exemple 3.

## L5 p. 3
DIAGONALISATION                                             1. VALEURS PROPRES, VECTEURS PROPRES      3

1. Soit $E = \mathbb{R}_n[X]$ l’espace des polynômes de degré ⩽ n. Soit $d : E \to E$, $P(X) \mapsto P'(X)$ l’application
de dérivation. Pour des raisons de degré,
$$P' = \lambda P \implies \lambda = 0 \text{ et } P \text{ constant}$$
   De plus, tout polynôme constant non nul est un vecteur propre de d, de valeur propre associée
   0 ; donc sp(d) = {0}.
2. (Cet exemple est en dimension infinie.) Soit E = C ∞ (R) l’espace des fonctions infiniment
dérivables de R dans R. Soit $d : E \to E$, $\varphi \mapsto \varphi'$ l’application de dérivation.
   Pour tout λ ∈ R, définissons la fonction
                                       eλ : R → R,   x ↦ exp(λx).
On a $e_\lambda' = \lambda e_\lambda$, donc chaque fonction $e_\lambda$ est un vecteur propre de d de valeur propre associée
   λ. Ici, sp(d) = R.


1.3. Sous-espaces propres
Cherchons une autre écriture de la relation de colinéarité définissant les vecteurs propres :
                                 f (v) = λv ⇐⇒ f (v) − λv = 0
                                             ⇐⇒ ( f − λ id E )(v) = 0
                                             ⇐⇒ v ∈ Ker( f − λ id E )
D’où la définition :
  Définition 2.
  Soit f un endomorphisme de E. Soit λ ∈ K. Le sous-espace propre associé à λ est le sous-espace
  vectoriel Eλ défini par :

                                          Eλ = Ker( f − λ id E )

On notera aussi ce sous-espace Eλ ( f ) si on souhaite signaler sa dépendance vis-à-vis de l’endomor-
phisme f .
Autrement dit :
                                            
                                      Eλ = v ∈ E | f (v) = λv

C’est le sous-espace vectoriel de E constitué des vecteurs propres de f associés à la valeur propre
λ, auquel on ajoute le vecteur nul. Être valeur propre, c’est donc exactement avoir un sous-espace
propre non trivial :
                                  λ valeur propre ⇐⇒ Eλ ≠ {0}
Remarque.
Plaçons-nous dans le cas où E est de dimension finie.
 • Si λ est une valeur propre de f , alors le sous-espace propre associé Eλ est de dimension ⩾ 1.
 • Le sous-espace propre Eλ est stable par f , c’est-à-dire f (Eλ ) ⊂ Eλ . En effet :
            v ∈ Ker( f − λ id E ) =⇒ f ( f (v)) = f (λv) = λ f (v) =⇒ f (v) ∈ Ker( f − λ id E )

  Théorème 1.
  Soit f un endomorphisme de E. Soient λ1 , . . . , λ r des valeurs propres distinctes de f . Alors les
  sous-espaces propres associés Eλ1 , . . . , Eλr sont en somme directe.

## L5 p. 4
DIAGONALISATION                                                        1. VALEURS PROPRES, VECTEURS PROPRES              4

On retrouve un résultat déjà prouvé dans le cas des matrices :
   Corollaire 1.
   Soient λ1 , . . . , λ r des valeurs propres distinctes de f et, pour 1 ⩽ i ⩽ r, soit vi un vecteur propre
   associé à λi . Alors les vi sont linéairement indépendants.

Cela implique que le nombre de valeurs propres est ⩽ dim E.
Avant de lire les exemples et la preuve de ce théorème, lire si besoin la section suivante sur les
sommes directes.
Exemple 4.
Reprenons l’exemple 1 avec f : R3 → R3 définie par
                                                                                
                         f (x, y, z) = − 2x − 2 y + 2z, −3x − y + 3z, −x + y + z .
Nous avions trouvé les valeurs propres et les vecteurs propres associés suivants :
             λ1 = −4       v1 = (1, 1, 0)        λ2 = 2     v2 = (0, 1, 1)        λ3 = 0     v3 = (1, 0, 1)
Par le corollaire 1, (v1 , v2 , v3 ) forme une famille libre de R3 (ce que l’on vérifie par un calcul
direct). Mais trois vecteurs indépendants de R3 forment automatiquement une base. Conclusion :
(v1 , v2 , v3 ) est une base de vecteurs propres de R3 .
Ce que l’on peut aussi écrire :
                                           R3 = Rv1 ⊕ Rv2 ⊕ Rv3
ou encore
                                            R3 = E−4 ⊕ E2 ⊕ E0 .
Exemple 5.
Reprenons l’exemple 2, avec f : Rn → Rn définie par (x 1 , . . . , x n−1 , x n ) ↦ (x 1 , . . . , x n−1 , 0).
Nous avions trouvé deux valeurs propres 0 et 1.
Pour la valeur propre 0, nous avions un seul vecteur propre en = (0, . . . , 0, 1), ainsi E0 = Ren .
Pour la valeur propre 1, nous avions trouvé n − 1 vecteurs propres linéairement indépendants
e1 = (1, 0, 0, . . .), e2 = (0, 1, 0, . . .),. . . , en−1 = (0, . . . , 0, 1, 0). Plus précisément,
                                                       
E1 = Ker( f −idRn ) = Vect(e1 , . . . , en−1 ) = (x 1 , x 2 , . . . , x n−1 , 0) ∈ Rn | x 1 , . . . , x n−1 ∈ R = Rn−1 ×{0}.
Nous avons bien
                                                                   
                                     Rn = E0 ⊕ E1 = Ren ⊕ Rn−1 × {0} .


Preuve du théorème 1. Pour chaque 1 ⩽ i ⩽ r, soit vi ∈ Eλi . On suppose v1 + · · · + vr = 0, et nous
allons montrer par récurrence qu’alors v1 = 0, v2 = 0,. . . , vr = 0.
Si r = 1, c’est vérifié. Fixons r ⩾ 2 et supposons notre assertion vraie pour les familles de r − 1
vecteurs. Soit une famille qui vérifie
                                            v1 + v2 + · · · + vr−1 + vr = 0.                                           (1)
Par composition par l’application linéaire f ,
                                   f (v1 ) + f (v2 ) + · · · + f (vr−1 ) + f (vr ) = 0.
Mais comme vi ∈ Eλi alors f (vi ) = λi vi et donc :
                                    λ1 v1 + λ2 v2 + · · · + λ r−1 vr−1 + λ r vr = 0.                                   (2)
À partir des équations (1) et (2), on calcule l’expression (2) − λ r (1) :
                            (λ1 − λ r )v1 + (λ2 − λ r )v2 + · · · + (λ r−1 − λ r )vr−1 = 0

## L5 p. 5
DIAGONALISATION                                                       1. VALEURS PROPRES, VECTEURS PROPRES     5

(le vecteur vr n’apparaît plus dans cette expression). On applique l’hypothèse de récurrence à la
famille de n − 1 vecteurs (λ1 − λ r )v1 , . . . ,(λ r−1 − λ r )vr−1 , ce qui implique que tous ces vecteurs
sont nuls :
                          (λ1 − λ r )v1 = 0          ...      (λ r−1 − λ r )vr−1 = 0
Comme les valeurs propres sont distinctes, alors λi − λ r ≠ 0 (pour i = 1, . . . , r − 1). Ainsi
                                           v1 = 0        ...       vr−1 = 0.
L’équation (1) implique en plus
                                                        vr = 0.
Cela termine la récurrence.


1.4. Rappels sur les sommes directes
Il faut bien comprendre le vocabulaire suivant. On commence par le cas de deux sous-espaces.
   Définition 3.
   Soient E1 , E2 deux sous-espaces vectoriels d’un espace vectoriel E.
    • La somme de E1 et de E2 est
                                           
                                 E1 + E2 = v1 + v2 | v1 ∈ E1 et v2 ∈ E2 .
    • On dit que E1 et E2 sont en somme directe si E1 ∩ E2 = {0}.
    • On dit que E1 et E2 sont en somme directe dans E si E1 + E2 = E et E1 ∩ E2 = {0}. On note
      alors E = E1 ⊕ E2 .

Cela se généralise à plusieurs sous-espaces.
   Définition 4.
   Soient E1 , E2 , . . . , E r des sous-espaces vectoriels d’un espace vectoriel E.
    • La somme de E1 , E2 , . . . , E r est
                                              
                       E1 + E2 + · · · + E r = v1 + v2 + · · · + vr | v1 ∈ E1 , v2 ∈ E2 , . . . , vr ∈ E r .
    • On dit que E1 , E2 , . . . , E r sont en somme directe si
                      ∀v1 ∈ E1 , . . . , ∀vr ∈ E r      v1 + · · · + vr = 0 =⇒ v1 = 0, . . . , vr = 0.
    • On dit que E1 , E2 , . . . , E r sont en somme directe dans E s’ils sont en somme directe et que
      E1 + E2 + · · · + E r = E. On note alors E = E1 ⊕ E2 ⊕ · · · ⊕ E r .

Exemple 6.
 • Si (v1 , . . . , vn ) est une famille libre de E, alors les droites Kv1 , . . . , Kvn sont en somme directe.
 • Si (v1 , . . . , vn ) est une base de E, alors les droites Kv1 , . . . , Kvn sont en somme directe dans E :
   E = Kv1 ⊕ · · · ⊕ Kvn .
La notion de somme directe généralise celle de base :
   Proposition 1.
   Les sous-espaces vectoriels E1 , . . . , E r sont en somme directe si et seulement si, pour chaque v ∈
   E1 + · · · + E r , il existe vi ∈ Ei unique (1 ⩽ i ⩽ r) tel que
                                                 v = v1 + v2 + · · · + vr .

## L5 p. 6
DIAGONALISATION                                                   1. VALEURS PROPRES, VECTEURS PROPRES          6

En particulier, E = E1 ⊕ · · · ⊕ E r si et seulement si, pour tout v ∈ E, il existe un unique vi ∈ Ei tel
que
                                            v = v1 + v2 + · · · + vr .
Voici une autre application : si E = E1 ⊕ · · · ⊕ E r et si Bi est une base de Ei (pour 1 ⩽ i ⩽ r) alors
B = B1 ∪ . . . ∪ B r est une base de E.

Il est facile de calculer la dimension d’une somme directe :
   Proposition 2.
   Les sous-espaces vectoriels E1 , . . . , E r sont en somme directe si et seulement si
                                 dim(E1 + · · · + E r ) = dim E1 + · · · + dim E r .

En particulier, si E = E1 + · · · + E r , alors les sous-espaces vectoriels E1 , . . . , E r sont en somme directe
dans E si et seulement si
                                          dim E = dim E1 + · · · + dim E r .
  Mini-exercices.
  1. Soit f : E → E un endomorphisme. Quel est le lien entre l’assertion « f injective » et les
     valeurs propres de f ? Si E est de dimension finie, que peut-on dire de plus ?
  2. Soit f : E → E un endomorphisme. Dire si les assertions suivantes sont vraies ou fausses.
     Justifier.
     (a) Si λ1 et λ2 sont valeurs propres, alors λ1 + λ2 aussi.
     (b) Si v1 et v2 sont vecteurs propres, alors v1 + v2 aussi.
     (c) Si λ est valeur propre, alors µ · λ aussi (pour µ ∈ K∗ ).
     (d) Si v est vecteur propre, alors µ · v aussi (pour µ ∈ K∗ ).
  3. Soient f , g : E → E deux endomorphismes. Dire si les assertions suivantes sont vraies ou
     fausses. Justifier.
     (a) Si λ est valeur propre pour f et pour g, alors λ est valeur propre pour f + g.
     (b) Si v est vecteur propre pour f et pour g, alors v est vecteur propre pour f + g.
     (c) Si λ est valeur propre pour f , alors µ · λ est valeur propre pour µ · f (pour µ ∈ K∗ ).
     (d) Si v est vecteur propre pour f , alors µ · v est vecteur propre pour µ · f (pour µ ∈ K∗ ).
  4. Montrer (sans utiliser le cours) que si λ et µ sont deux valeurs propres distinctes d’un
     endomorphisme f : E → E alors Eλ ∩ Eµ = {0}.
  5. Montrer que si f : E → E est un endomorphisme vérifiant f 2 = f (c’est-à-dire, pour tout
     x ∈ E, f ( f (x)) = f (x)) alors E0 = Ker f et E1 = Im f .

## L5 p. 8
DIAGONALISATION                                                          2. POLYNÔME CARACTÉRISTIQUE     8

Exemple 7.
Si D est la matrice diagonale
$$D=\begin{pmatrix}\lambda_1&0&\cdots&0\\0&\lambda_2&\ddots&\vdots\\\vdots&\ddots&\ddots&0\\0&\cdots&0&\lambda_n\end{pmatrix}$$
alors χ D (X ) = (λ1 − X ) · · · (λn − X ) et donc les λi sont les racines de χ D (X ) et aussi les valeurs
propres de D.
Exemple 8.
Soit E un C-espace vectoriel de dimension finie. Soit f : E → E une symétrie, c’est-à-dire un
endomorphisme qui vérifie f 2 = − f . Montrons que le polynôme caractéristique est de la forme
χ f (X ) = ±X a (X + 1) b avec a, b ⩾ 0.
Pour cela, cherchons quelle peut être une valeur propre de f . Soit λ ∈ K une valeur propre, et soit
v ∈ E \ {0} un vecteur propre associé. Alors :
                                               
                          f (v) = λv =⇒ f f (v) = f (λv)
                                     =⇒ − f (v) = λ f (v)          car f 2 = − f
                                     =⇒ −λv = λ2 v             car v vecteur propre
                                     =⇒ −λ = λ2            car v non nul
                                     =⇒ λ(λ + 1) = 0
                                     =⇒ λ = 0       ou     λ = −1
Conséquence : les seules valeurs propres possibles sont 0 ou −1. Par la proposition 3, les seules
racines possibles de χ f (X ) sont 0 et −1. Donc χ f (X ) = αX a (X + 1) b où α ∈ C∗ , a, b ⩾ 0. Nous
verrons juste après que le coefficient dominant est ±1. Ainsi χ f (X ) = ±X a (X + 1) b .


2.3. Coefficients du polynôme caractéristique

   Proposition 4.
   Soit E un K-espace vectoriel de dimension n. Soit f : E → E un endomorphisme. Soit A la matrice
   de f dans une base B. Le polynôme caractéristique de f est de degré n et vérifie :
                           χ f (X ) = (−1)n X n + (−1)n−1 (tr A)X n−1 + · · · + det A.

Si f admet n valeurs propres, qui sont donc toutes les racines de χ f (X ), alors de l’égalité
                                                     n
                                                     Y
                                   χ f (X ) = (−1) n
                                                       (X − λi )
                                                         i=1
on en déduit :

                               La somme des valeurs propres vaut tr A.


                              Le produit des valeurs propres vaut det A.

## L5 p. 11
DIAGONALISATION                                                                      3. DIAGONALISATION   11

                              f diagonalisable       ⇐⇒           A diagonalisable

Cette proposition est facile, mais il faut bien comprendre ce lien.

Démonstration.
 • =⇒. Soit f un endomorphisme diagonalisable.
   — Si D est la matrice de f dans la base (v1 , . . . , vn ) formée de vecteurs propres, alors D est
       une matrice diagonale. En effet, comme f (vi ) = λi vi , la matrice D est diagonale et le i-ème
       coefficient de la diagonale est λi .
   — Si A est la matrice de f dans une base B quelconque, alors A est semblable à la matrice D
       ci-dessus. Il existe donc P inversible telle que D = P −1 AP soit diagonale.
 • ⇐=. Soit A une matrice diagonalisable.
   L’endomorphisme f , considéré comme une application f : Kn → Kn , s’écrit f (X ) = AX où les
   coordonnées de X s’expriment dans la base canonique (Y1 , . . . , Yn ) :
$$Y_1=\begin{pmatrix}1\\0\\0\\\vdots\end{pmatrix}\qquad Y_2=\begin{pmatrix}0\\1\\0\\\vdots\end{pmatrix}\qquad\cdots$$
   Soit P une matrice telle que D = P −1 AP soit une matrice diagonale. Notons λ1 , . . . , λn les
   coefficients de la diagonale. Notons (X 1 , . . . , X n ) les vecteurs colonnes de P. Ils s’obtiennent
   aussi comme X i = PYi . Montrons que X i est un vecteur propre de f , associé à la valeur propre
   λi :
                  f (X i ) = AX i = (P DP −1 )(PYi ) = P DYi = P(λi Yi ) = λi (PYi ) = λi X i .
   Comme P est inversible, alors (X 1 , . . . , X n ) est une base de vecteurs propres.


Exemple 11 (Projection).
On suppose que E = F ⊕ G avec F et G deux sous-espaces vectoriels de E. N’importe quel v ∈ E se
décompose de façon unique en v = x + y avec x ∈ F , y ∈ G. La projection sur F suivant G est
l’endomorphisme de E défini par :
                                        p:          E      −→ E
                                                v = x + y ⟼ x
 • Pour v = x ∈ F , on a p(x) = x ; ces x sont les vecteurs propres pour la valeur propre 1 :
                                          F = Ker(p − id E ) = E1 (p).
 • Pour v = y ∈ G, on a p( y) = 0 ; ces y sont les vecteurs propres pour la valeur propre 0 :
                                             G = Ker p = E0 (p).
 • Comme E = F ⊕ G, alors l’union d’une base de vecteurs propres de E1 (p) et d’une base de
   vecteurs propres de E0 (p) forme une base de vecteurs propres de E.
 • Conclusion : p est diagonalisable.
Exemple 12 (Réflexion).
On suppose encore que E = F ⊕ G. On définit la réflexion par rapport à F suivant G par :
                                     r:         E      −→   E
                                            v = x + y ⟼ x − y
De façon semblable à l’exemple précédent, on montre que r est diagonalisable avec
                  F = Ker(r − id E ) = E1 (r)       et          G = Ker(r + id E ) = E−1 (r).

## L6 p. 1
# Résumé de cours

Dans tout ce chapitre, $\mathbb{K}$ désigne l'ensemble $\mathbb{R}$ ou $\mathbb{C}$.

## Éléments propres

### Valeurs propres d'un endomorphisme

Soit $E$ un $\mathbb{K}$-espace vectoriel et $u$ un endomorphisme de $E$.

**Définition :** *Un scalaire $\lambda\in\mathbb{K}$ est une **valeur propre** de $u$ s'il existe un vecteur $x$ de $E$ tel que :*
- (i) $x\neq 0$ ;
- (ii) $u(x)=\lambda x$.

**Commentaire** ▷ L'ensemble des valeurs propres de $u$ est appelé le **spectre de $u$**, que l'on note $\mathrm{Sp}(u)$.

> **Proposition 3.1** — Les propositions suivantes sont équivalentes :
> - (i) $\lambda$ est une valeur propre de $u$ ;
> - (ii) l'endomorphisme $\lambda\,\mathrm{id}_E-u$ n'est pas injectif.

**Commentaire** ▷ Si $E$ est de dimension **finie**, on sait que, $\lambda\,\mathrm{id}_E-u$ n'est pas injectif, est équivalent à, $\lambda\,\mathrm{id}_E-u$ n'est pas bijectif. Et par conséquent :

$$\boxed{\lambda\in\mathrm{Sp}(u)\iff\det(\lambda\,\mathrm{id}_E-u)=0}$$

> **Théorème 3.2** — Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$ de dimension **finie** égale à $n$. La fonction $x\mapsto\det(x\,\mathrm{id}_E-u)$ est polynomiale, unitaire de degré $n$.

**Définition :** *On appelle **polynôme caractéristique** de $u$, et l'on note $\chi_u$, le polynôme*

$$\boxed{\chi_u(X)=\det(X\,\mathrm{id}_E-u).}$$

**Commentaires** ▷ Supposons que $E$ soit de dimension $n$. Si $\mathcal{B}$ est une base de $E$ et si $A=(a_{ij})$ est la matrice de $u$ dans $\mathcal{B}$. On a :

$$\chi_u(X)=\det(XI_n-A)=\begin{vmatrix}X-a_{11}&-a_{12}&\cdots&-a_{1n}\\-a_{21}&X-a_{22}&\cdots&-a_{2n}\\\vdots&&\ddots&\vdots\\-a_{n1}&\cdots&\cdots&X-a_{nn}\end{vmatrix};$$

on admet que cette relation s'écrit sous la forme :

$$\chi_u(X)=X^n-\mathrm{Tr}(u)X^{n-1}+\cdots+(-1)^n\det(u).$$

Le polynôme caractéristique de $u$ est **un polynôme de degré $n$** de coefficient dominant égal à 1, qui est indépendant de la base dans laquelle on effectue le calcul.

▷ Les valeurs propres de $u$ sont les **racines** du polynôme caractéristique de $u$.

▷ Puisqu'un polynôme de degré $n$ admet au maximum $n$ racines (comptées avec leurs multiplicités), un endomorphisme d'un $\mathbb{K}$-espace vectoriel de dimension $n$ admet **au maximum** $n$ valeurs propres deux à deux distinctes.

## L6 p. 2
### Valeurs propres d'une matrice

Soit $A\in\mathcal{M}_n(\mathbb{K})$, $n\geqslant 2$.

**Définition :** *Un scalaire $\lambda\in\mathbb{K}$ est une **valeur propre** de la matrice $A$ s'il existe une matrice colonne $X\in\mathcal{M}_{n,1}(\mathbb{K})$ telle que :*
- (i) $X\neq 0$ ;
- (ii) $AX=\lambda X$.

> **Proposition 3.3** — Soit $\lambda\in\mathbb{K}$. Les propositions suivantes sont équivalentes :
> - (i) $\lambda$ est une valeur propre de $A$ ;
> - (ii) la matrice $\lambda I_n-A$ n'est pas inversible ;
> - (iii) $\det(\lambda I_n-A)=0$.

**Définition :** *On appelle **polynôme caractéristique de la matrice** $A$ de $\mathcal{M}_n(\mathbb{K})$, et l'on note $\chi_A$, le polynôme*

$$\boxed{\chi_A(X)=\det(XI_n-A).}$$

**Commentaire** ▷ Le polynôme caractéristique d'une matrice de $\mathcal{M}_n(\mathbb{K})$ est un polynôme de degré $n$, de coefficient dominant égal à 1. Une matrice de $\mathcal{M}_n(\mathbb{K})$ admet au maximum $n$ valeurs propres deux à deux distinctes.

> **Proposition 3.4** — Soient $\lambda\in\mathbb{K}$ et $A\in\mathcal{M}_n(\mathbb{K})$. Les propositions suivantes sont équivalentes :
> - (i) $\lambda$ est une valeur propre de $A$ ;
> - (ii) $\lambda$ est une racine du polynôme caractéristique de $A$ ;
> - (iii) $\lambda$ est une valeur propre de $v$, endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A$ ;
> - (iv) $\lambda$ est une valeur propre de tout endomorphisme d'un $\mathbb{K}$-espace vectoriel de dimension $n$ dont la matrice dans une base est $A$.

> **Proposition 3.5** — Deux matrices semblables ont le même polynôme caractéristique.

**Commentaire** ▷ En particulier, deux matrices semblables ont le même spectre.

### Vecteurs propres d'un endomorphisme, sous-espace propre

Soit $E$ un $\mathbb{K}$-espace vectoriel et $u$ un endomorphisme de $E$.

**Définition :** *On dit qu'un vecteur $x$ de $E$ est un **vecteur propre** de $u$ lorsque :*
- (i) $x\neq 0$ ;
- (ii) il existe $\lambda\in\mathbb{K}$ tel que $u(x)=\lambda x$. Ce scalaire $\lambda$ (nécessairement **unique**) est appelé **la valeur propre** associée à $x$ ; $x$ est **un vecteur propre** associé à la **valeur propre** $\lambda$.

**Commentaires** ▷ Un vecteur non nul $x$ est un vecteur propre de $u$ si et seulement si la droite vectorielle $\mathrm{Vect}(x)$ est stable par $u$.

▷ Si $x$ est un vecteur propre de $u$ associé à la valeur propre $\lambda$, alors $x$ est un vecteur non nul appartenant à $\ker(u-\lambda\,\mathrm{id}_E)$. Cela motive la définition suivante.

## L6 p. 3
**Définition :** *Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$, $\lambda$ une valeur propre de $u$. Le **sous-espace propre associé à $\lambda$** est l'ensemble noté $E_\lambda(u)$, défini par :*

$$\boxed{E_\lambda(u)=\ker(u-\lambda\,\mathrm{id}_E)=\{x\in E,\ u(x)=\lambda x\}}.$$

**Commentaire** ▷ L'ensemble $E_\lambda(u)$ est donc formé du vecteur nul $0_E$ et de l'ensemble des vecteurs propres de $u$ associés à la valeur propre $\lambda$. C'est un sous-espace vectoriel de $E$, et puisque un vecteur propre est non nul par définition, on a toujours : $\dim\big(E_\lambda(u)\big)\geqslant 1$.

> **Théorème 3.6** — Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$. Alors toute famille finie de vecteurs propres de $u$ associés à des valeurs propres **distinctes deux à deux** est libre.

> **Corollaire 3.7** — Une somme finie de sous-espaces propres associés à des valeurs propres distinctes deux à deux est directe.

### Vecteurs propres d'une matrice

Soit $A\in\mathcal{M}_n(\mathbb{K})$, $n\geqslant 1$.

**Définition :** *Une matrice colonne $X\in\mathcal{M}_{n,1}(\mathbb{K})$ est un **vecteur propre** de $A$ lorsque :*
- (i) $X\neq 0$ ;
- (ii) il existe $\lambda\in\mathbb{K}$ tel que $AX=\lambda X$. Ce scalaire $\lambda$ (nécessairement unique) est appelé **la valeur propre** associée à $X$ ; $X$ est **un vecteur propre** associé à la **valeur propre** $\lambda$.

**Commentaires** ▷ Si $X$ est un vecteur propre de $A$ associé à la valeur propre $\lambda$, alors $X$ est un vecteur non nul appartenant à $\ker(A-\lambda I_n)$. Ce noyau est appelé le **sous-espace propre associé à $\lambda$**, il est noté $E_\lambda(A)$ :

$$\boxed{E_\lambda(A)=\ker(A-\lambda I_n)=\{X\in\mathcal{M}_{n,1}(\mathbb{K})\mid AX=\lambda X\}.}$$

▷ Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension $n$, $\mathcal{B}$ une base de $E$, $u$ un endomorphisme de $E$. On note $A=\mathrm{Mat}_{\mathcal{B}}(u)$ et on a :

$$\boxed{x\text{ est un vecteur propre de }u\iff X=\mathrm{Mat}_{\mathcal{B}}(x)\text{ est un vecteur propre de }A}$$

## Réduction en dimension finie

Soit $E$ un $\mathbb{K}$-espace vectoriel de **dimension finie** égale à $n$ et $u$ un endomorphisme de $E$.

### Ordre de multiplicité d'une valeur propre

**Définition :** *Soit $\lambda$ une valeur propre de $u$. **L'ordre de multiplicité de la valeur propre $\lambda$** est l'entier noté $m_\lambda(u)$ défini par :*

$$\boxed{m_\lambda(u)=\max\big\{k\in[\![1,n]\!],\ (X-\lambda)^k\text{ divise }\chi_u(X)\big\}.}$$

**Commentaires** ▷ Il s'agit de l'ordre de multiplicité de $\lambda$ en tant que racine du polynôme caractéristique de $u$. Puisque le polynôme caractéristique $\chi_u$ est de degré $n$, on a : $1\leqslant m_\lambda(u)\leqslant n$.

## L6 p. 4
▷ Si $\chi_u$ est scindé sur $\mathbb{K}$ et si $\lambda_1,\dots,\lambda_p$ sont les valeurs propres de $u$, alors :

$$\chi_u(X)=\prod_{i=1}^{p}(X-\lambda_i)^{m_{\lambda_i}(u)}.$$

▷ Si $\lambda$ est une valeur propre d'une matrice $A$ de $\mathcal{M}_n(\mathbb{K})$, son ordre de multiplicité est défini de manière analogue : il s'agit de l'ordre de multiplicité de $\lambda$ en tant que racine du polynôme caractéristique de $A$. On le note $m_\lambda(A)$.

Le théorème suivant donne une minoration plus précise de l'ordre de multiplicité d'une valeur propre.

> **Théorème 3.8** — Soit $\lambda$ une valeur propre de $u$. L'ordre de multiplicité de $\lambda$ est supérieur ou égal à la dimension du sous-espace propre associé :
> $$\boxed{1\leqslant\dim\big(E_\lambda(u)\big)\leqslant m_\lambda(u)}$$

**Commentaire** ▷ Si $\lambda$ est une valeur propre simple de $\chi_u$, c'est-à-dire de multiplicité égale à 1, l'espace propre associé est une droite vectorielle.

## Diagonalisation

### Endomorphisme diagonalisable

**Définition :** *L'endomorphisme $u$ d'un $\mathbb{K}$-espace vectoriel $E$ de dimension finie est dit **diagonalisable** lorsqu'il existe une base de $E$ dans laquelle sa matrice est diagonale.*

**Commentaires** ▷ Une telle base est constituée de vecteurs propres de $u$, et n'est pas unique. On parle de base de diagonalisation de $u$.

▷ **Diagonaliser** $u$ consiste à déterminer une base de diagonalisation de $u$. Elle s'obtient (lorsque $u$ est diagonalisable) par **concaténation de bases de chaque sous-espace propre de $u$**.

> **Théorème 3.9** — Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$ de dimension finie. Les propositions suivantes sont équivalentes :
> - (i) $u$ est diagonalisable ;
> - (ii) il existe une base de $E$ formée de vecteurs propres de $u$ ;
> - (iii) la somme des sous-espaces propres de $u$ est égale à $E$ ;
> - (iv) le polynôme caractéristique de $u$ est scindé sur $\mathbb{K}$ et l'ordre de multiplicité de chaque valeur propre de $u$ est égal à la dimension du sous-espace propre associé.

> **Proposition 3.10** — Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$ de dimension finie. Si le polynôme caractéristique de $u$ est scindé à racines simples, alors $u$ est diagonalisable.

### Projecteur et symétrie

> **Théorème 3.11** — Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie et $p$ un projecteur de $E$ différent de $\mathrm{id}_E$ et de l'endomorphisme nul. Alors $p$ est diagonalisable et $\mathrm{Sp}(p)=\{0,1\}$.

**Commentaire** ▷ On rappelle qu'un projecteur $p$ de $E$ est un endomorphisme vérifiant $p^2=p$.

## L6 p. 5
> **Théorème 3.12** — Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie et $s$ une symétrie de $E$ différente de $\pm\mathrm{id}_E$. Alors $s$ est diagonalisable et $\mathrm{Sp}(s)=\{-1,1\}$.

**Commentaire** ▷ On rappelle qu'une symétrie de $E$ est un endomorphisme vérifiant $s^2=\mathrm{id}_E$.

### Matrice diagonalisable

**Définition :** *Une matrice $A$ de $\mathcal{M}_n(\mathbb{K})$ est **diagonalisable** lorsqu'elle est semblable à une matrice diagonale.*

**Commentaires** ▷ Une matrice $A$ de $\mathcal{M}_n(\mathbb{K})$ est diagonalisable s'il existe une matrice $P$ de $\mathrm{GL}_n(\mathbb{K})$ telle que la matrice $D=P^{-1}AP$ soit diagonale. Désignons par $C_1,\dots,C_n$ les colonnes de la matrice $P$ et posons $D=\mathrm{diag}(\lambda_1,\dots,\lambda_n)$. La relation $D=P^{-1}AP$ est équivalente à $AP=PD$ et donc à :

$$\forall j\in[\![1,n]\!],\quad AC_j=\lambda_j C_j.$$

**Les colonnes de la matrice $P$ sont des vecteurs propres de la matrice $A$.**

▷ Diagonaliser une matrice $A$ (lorsque cela est possible) consiste à déterminer une matrice inversible $P$ telle que la matrice $P^{-1}AP$ soit diagonale.

▷ On dit que la matrice $A\in\mathcal{M}_n(\mathbb{R})$ est diagonalisable sur $\mathbb{R}$ (resp. sur $\mathbb{C}$) s'il existe une matrice $P$ inversible à coefficients réels (resp. complexes) telle que $P^{-1}AP$ soit diagonale.

> **Théorème 3.13** — Soit $A\in\mathcal{M}_n(\mathbb{K})$. Les propositions suivantes sont équivalentes.
> - (i) $A$ est diagonalisable ;
> - (ii) l'endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A$ est diagonalisable ;
> - (iii) tout endomorphisme d'un $\mathbb{K}$-espace vectoriel de dimension $n$ dont la matrice dans une base est $A$, est diagonalisable.

Le **théorème 3.9** s'applique également aux matrices.

> **Théorème 3.14** — Soit $A$ une matrice de $\mathcal{M}_n(\mathbb{K})$. Les propositions suivantes sont équivalentes :
> - (i) $A$ est diagonalisable ;
> - (ii) il existe une base de $\mathcal{M}_{n,1}(\mathbb{K})$ formée de vecteurs propres de $A$ ;
> - (iii) la somme des sous-espaces propres de $A$ est égale à $\mathcal{M}_{n,1}(\mathbb{K})$ ;
> - (iv) le polynôme caractéristique de $A$ est scindé sur $\mathbb{K}$ et l'ordre de multiplicité de chaque valeur propre de $A$ est égal à la dimension du sous-espace propre associé.

> **Proposition 3.15** — Soit $A$ une matrice de $\mathcal{M}_n(\mathbb{K})$. Si le polynôme caractéristique de $A$ est scindé à racines simples, alors $A$ est diagonalisable.

### Matrices symétriques réelles

> **Théorème 3.16** (théorème spectral) — Toute matrice symétrique à coefficients réels est diagonalisable.

**Commentaire** ▷ Ce théorème ne s'applique pas aux matrices symétriques à coefficients complexes.

## L6 p. 8
# Méthodes

## Comment déterminer les valeurs propres de $u\in\mathcal{L}(E)$ si $E$ est de dimension infinie

> **Méthode 3.1** — On revient à la définition d'une valeur propre, et on résout l'équation aux éléments propres $u(x)=\lambda x$. Pour cela, on peut procéder par analyse-synthèse.
> - *Analyse* – On suppose que le scalaire $\lambda$ est une valeur propre de $u$, on cherche une (des) condition(s) nécessaire(s) à l'existence d'un vecteur $x$ non nul vérifiant $u(x)=\lambda x$.
> - *Synthèse* – On vérifie que les conditions obtenues sont suffisantes, c'est-à-dire que $x$ est un vecteur non nul de $E$ vérifiant $u(x)=\lambda x$.

**Mise en œuvre : exercice 3.4** et **exercice 3.10**.

**Exemple 3.1** – *Déterminer les valeurs propres de l'endomorphisme $u$ de $\mathbb{R}[X]$ défini par :*

$$\forall P\in\mathbb{R}[X],\quad u(P)=(X^2-X)P(1)+(X^2+X)P(-1).$$

▷ *Analyse* – Soit $\lambda\in\mathbb{R}$. Supposons que $\lambda$ soit une valeur propre de $u$. Il existe alors un polynôme $P$ non nul tel que $u(P)=\lambda P$ soit :

$$\big(P(1)+P(-1)\big)X^2-\big(P(1)-P(-1)\big)X=\lambda P.\qquad(*)$$

À ce stade, on distingue deux cas suivant que $\lambda$ soit nul ou non.

⋄ Si $\lambda=0$, puisque $(X,X^2)$ est libre dans $\mathbb{R}[X]$ on a :

$$\begin{cases}P(1)+P(-1)=0\\P(1)-P(-1)=0\end{cases}\iff P(1)=P(-1)=0.$$

Le polynôme $P$ admet $1$ et $-1$ comme racines donc il existe un polynôme $Q$ non nul tel que $P=(X-1)(X+1)Q$.

⋄ Si $\lambda\neq 0$, alors $P=\dfrac{\big(P(1)+P(-1)\big)X^2-\big(P(1)-P(-1)\big)X}{\lambda}$ et $P\in\mathrm{Vect}(X,X^2)$. Il existe ainsi $(a,b)\neq(0,0)$ tel que : $P=aX^2+bX$. La relation $(*)$ s'écrit alors :

$$2aX^2-2bX=\lambda(aX^2+bX).$$

On en déduit que : $\begin{cases}a(\lambda-2)=0\\b(\lambda+2)=0\end{cases}$. Puisque $(a,b)\neq 0$, le système précédent est équivalent à :

$$\begin{cases}a\neq 0\\\lambda=2\\b=0\end{cases}\quad\text{ou}\quad\begin{cases}b\neq 0\\\lambda=-2\\a=0\end{cases}.$$

Finalement, les valeurs propres possibles de $u$ sont $0$, $2$ et $-2$.

## L6 p. 9
▷ *Synthèse* – Vérifions que $0$, $2$ et $-2$ sont valeurs propres de $u$.

⋄ Soit $Q$ un polynôme non nul et posons $P=(X-1)(X+1)Q$. Puisque $P(1)=P(-1)=0$, on a $u(P)=0$. Ainsi $0$ est valeur propre de $u$.

⋄ On a $u(X^2)=2X^2$, donc $2$ est valeur propre de $u$.

⋄ On a $u(X)=-2X$ donc $-2$ est valeur propre de $u$.

En résumé, on a prouvé que $\mathrm{Sp}(u)=\{0,2,-2\}$ et de plus on a établi que :

$$E_0(u)=\{(X^2-1)Q\mid Q\in\mathbb{R}[X]\},\quad E_2(u)=\mathrm{Vect}(X^2),\quad E_{-2}(u)=\mathrm{Vect}(X).$$

## Comment déterminer les éléments propres de $u\in\mathcal{L}(E)$ si $E$ est un $\mathbb{K}$-espace vectoriel de dimension $n$

> **Méthode 3.2** —
> - On détermine la matrice $A$ de $u$ dans une base de $E$.
> - On calcule le polynôme caractéristique de $u$ : $\chi_u(X)=\det(XI_n-A)$.
> - On détermine ses racines dans $\mathbb{K}$.
> - Pour chaque valeur propre $\lambda$ de $u$, on détermine une base de $E_\lambda(u)=\ker(u-\lambda\,\mathrm{id}_E)$.

**Mise en œuvre :** de l'**exercice 3.11** à l'**exercice 3.17**

**Exemple 3.2** – *Soit $T=\begin{pmatrix}1&3\\0&2\end{pmatrix}$. Déterminer les éléments propres de l'endomorphisme $u$ de $\mathcal{M}_2(\mathbb{R})$ défini par :*

$$\forall M\in\mathcal{M}_2(\mathbb{R}),\quad u(M)=TM.$$

▷ Notons $\mathcal{B}=(E_{11},E_{12},E_{21},E_{22})$ la base canonique de $\mathcal{M}_2(\mathbb{R})$. On a :

$$u(E_{11})=E_{11},\ u(E_{12})=E_{12},\ u(E_{21})=\begin{pmatrix}3&0\\2&0\end{pmatrix}=3E_{11}+2E_{21},\ u(E_{22})=\begin{pmatrix}0&3\\0&2\end{pmatrix}=3E_{12}+2E_{22}.$$

On en déduit que la matrice de $u$ dans $\mathcal{B}$ est :

$$A=\begin{pmatrix}1&0&3&0\\0&1&0&3\\0&0&2&0\\0&0&0&2\end{pmatrix}.$$

▷ Puisque $A$ est triangulaire, on a : $\chi_u(X)=(X-1)^2(X-2)^2$. Les valeurs propres de $u$ sont $1$ et $2$.

▷ *Recherche d'une base de $E_1(u)$.* La matrice

$$A-I_4=\begin{pmatrix}0&0&3&0\\0&0&0&3\\0&0&1&0\\0&0&0&1\end{pmatrix}$$

est de rang 2, donc d'après le théorème du rang, $E_1(A)=\ker(A-I_4)$ est de dimension 2. On vient de constater que $E_{11}$ et $E_{12}$ sont des vecteurs propres de $u$ associés à la valeur propre $1$, la famille $(E_{11},E_{12})$ étant libre, c'est une base de $E_1(u)$ : $E_1(u)=\mathrm{Vect}(E_{11},E_{12})$.

## L6 p. 10
▷ *Recherche d'une base de $E_2(u)$.* On a :

$$(A-2I_4)\begin{pmatrix}x\\y\\z\\t\end{pmatrix}=0\iff\begin{pmatrix}-1&0&3&0\\0&-1&0&3\\0&0&0&0\\0&0&0&0\end{pmatrix}\begin{pmatrix}x\\y\\z\\t\end{pmatrix}=0\iff\begin{cases}-x+3z=0\\-y+3t=0\end{cases}.$$

On en déduit que $E_2(A)$ est de dimension 2. De plus, en posant $X_1=\begin{pmatrix}3\\0\\1\\0\end{pmatrix}$ et $X_2=\begin{pmatrix}0\\3\\0\\1\end{pmatrix}$, on définit une famille libre de $E_2(A)$ et donc une base de $E_2(A)$. Ainsi, on a :

$$E_2(u)=\mathrm{Vect}(3E_{11}+E_{21},3E_{12}+E_{22})=\mathrm{Vect}\left(\begin{pmatrix}3&0\\1&0\end{pmatrix},\begin{pmatrix}0&3\\0&1\end{pmatrix}\right).$$

## Comment justifier que $\lambda\in\mathbb{K}$ est valeur propre de $u\in\mathcal{L}(E)$

> **Méthode 3.3** —
> - On détermine un vecteur $x$ non nul vérifiant $u(x)=\lambda x$.
> - On établit que l'endomorphisme $u-\lambda\,\mathrm{id}_E$ n'est pas injectif.
> - Si $E$ est de dimension **finie**, on montre que $\lambda$ est racine du polynôme caractéristique de $u$, ce qui revient à établir que $\det(\lambda\,\mathrm{id}_E-u)=0$.

**Exemple 3.3** – *Soit $a\in\mathbb{K}$ et $u$ l'endomorphisme de $\mathbb{K}^3$ canoniquement associé à la matrice*

$$A=\begin{pmatrix}1&-1&0\\a&-1&1\\0&1+a&3\end{pmatrix}.$$

*Déterminer la valeur de $a$ pour que $2$ soit valeur propre de $u$.*

$2$ est valeur propre de $u$ si et seulement si $\chi_u(2)=\det(2I_3-A)=0$. Or $\det(2I_3-A)=-(4+2a)$, ainsi $2$ est valeur propre de $u$ si et seulement si $a=-2$.

## Comment justifier que $x\in E$ est vecteur propre de $u\in\mathcal{L}(E)$

> **Méthode 3.4** —
> - On commence par vérifier que $x$ est non nul.
> - On établir ensuite que les vecteurs $x$ et $u(x)$ sont colinéaires. On a plusieurs possibilités :
>   - on calcule $u(x)$ et on montre qu'il existe un scalaire $\lambda$ tel que $u(x)=\lambda x$ ;
>   - on montre que $\mathrm{Vect}(x)$ est stable par $u$.

**Exemple 3.4** – *Soit $A=\begin{pmatrix}5&-1&1\\-1&3&1\\-1&1&3\end{pmatrix}$ et soit $u$ l'endomorphisme de $\mathbb{R}^3$ canoniquement associé à la matrice $A$. Justifier que $x=(-1,-2,1)$ est un vecteur propre de $u$.*

## L6 p. 11
▷ Le vecteur $x$ est non nul.

▷ On a $A\begin{pmatrix}-1\\-2\\1\end{pmatrix}=\begin{pmatrix}-2\\-4\\2\end{pmatrix}$, ainsi $u(x)=2x$. Finalement $x$ est un vecteur propre de $u$ associé à la valeur propre $2$.

**Exemple 3.5** – *Soit $f$ un endomorphisme d'un $\mathbb{C}$-espace vectoriel $E$, $\lambda$ une valeur propre de $f$ et $g$ un endomorphisme de $E$ commutant avec $f$. On suppose que $\dim\big(E_\lambda(f)\big)=1$. Montrer que si $x$ est un vecteur propre de $f$ associé à la valeur propre $\lambda$, alors $x$ est un vecteur propre de $g$.*

▷ Puisque $x$ est non nul, alors $(x)$ est une base de $E_\lambda(f)$ et donc $E_\lambda(f)=\mathrm{Vect}(x)$.

▷ Montrons que $E_\lambda(f)$ est stable par $g$. Soit $y\in E_\lambda(f)$. Montrons que $g(y)\in E_\lambda(f)$. Puisque $f$ et $g$ commutent, on a, par linéarité de $g$ :

$$f\big(g(y)\big)=g\big(f(y)\big)=g(\lambda y)=\lambda g(y).$$

Finalement $g(y)\in E_\lambda(f)$ et $E_\lambda(f)=\mathrm{Vect}(x)$ est stable par $g$.

▷ On en déduit que $x$ est un vecteur propre de $g$.

## Comment prouver qu'une matrice $A\in\mathcal{M}_n(\mathbb{K})$ (ou qu'un endomorphisme) est diagonalisable

> **Méthode 3.5** — On applique l'une des propositions du **théorème 3.14** ou la **proposition 3.15**, pour cela :
> - on détermine le polynôme caractéristique de $A$ ;
> - on vérifie qu'il est scindé sur $\mathbb{K}$ ;
> - on recherche la dimension de chaque sous-espace propre que l'on compare avec l'ordre de multiplicité de la valeur propre.

**Mise en œuvre :** de l'**exercice 3.11** à l'**exercice 3.17**, de l'**exercice 3.25** à l'**exercice 3.29**.

**Exemple 3.6** – *La matrice $A=\begin{pmatrix}0&1&1\\1&2&-1\\-1&1&2\end{pmatrix}$ est-elle diagonalisable sur $\mathbb{R}$ ?*

▷ On détermine le polynôme caractéristique de $A$ :

$$\chi_A(X)=(X-2)\begin{vmatrix}1&-1&-1\\1&X-2&1\\1&-1&X-2\end{vmatrix}\qquad C_1\longleftarrow C_1+C_2+C_3$$

$$\chi_A(X)=(X-2)\begin{vmatrix}1&-1&-1\\0&X-1&2\\0&0&X-1\end{vmatrix}\qquad L_i\longleftarrow L_i-L_1$$

$$\chi_A(X)=(X-2)(X-1)^2.$$

$\chi_A$ est scindé sur $\mathbb{R}$. Les valeurs propres de $A$ sont $2$ et $1$ de multiplicité respective $1$ et $2$.

▷ Puisque $2$ est de multiplicité $1$, on sait que $\dim E_2(A)=1$ (**théorème 3.8**).
