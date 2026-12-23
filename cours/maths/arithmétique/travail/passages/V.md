# Partie V : lignes du tableau

| R147 | Entiers congrus modulo n ; notation a ≡ b [n] | définition | L2:p17,L4:p9 | V.A.1 | mixte : cadre de L2 (n ∈ ℤ, puis n ∈ ℕ), L4 se limite à n ≥ 2 ; citer les autres écritures de L4 (mod n) ; HP PT/PTSI |
| R148 | n divise a si et seulement si a ≡ 0 [n] | propriété | L4:p9 | V.A.1 | garder L4 ; pas de preuve dans la source ; HP PT/PTSI |
| R149 | Exemples de congruences : 15 et 72 modulo 7, 3 ≡ -11 [7], 5x + 8 ≡ 3 [5], puissances de 11 modulo 10 | exemple | L4:p9 | V.A.1 | garder L4 ; l'exposant « 20xx, année en cours » est gardé tel quel ; HP PT/PTSI |
| R150 | La congruence modulo n est une relation d'équivalence sur ℤ ; classes de congruence ; modulo n et modulo -n identiques | propriété + définition | L2:p17,L4:p9 | V.A.1 | mixte : L4 détaille réflexivité, symétrie, transitivité ; preuve réduite à « utiliser la définition » dans L4, renvoi à un autre chapitre dans L2 (à retirer) ; HP PT/PTSI |
| R151 | Il existe exactement n classes modulo n ; tout k est congru à un unique r de 0 à n-1 | proposition + preuve | L2:p17 | V.A.2 | garder L2 ; HP PT/PTSI |
| R152 | Trouver un « bon » représentant de a modulo n : prendre le reste de la division euclidienne de a par n | méthode | L4:p10 | V.A.2 | garder L4 (remarque de la source) ; quotient noté q (b dans L4) ; HP PT/PTSI |
| R153 | Compatibilité de la congruence avec l'addition et la multiplication | proposition + preuve | L2:p17,L4:p9-10 | V.A.3 | mixte (énoncés identiques) ; deux preuves : première L2 p17, deuxième L4 p10 (produit seulement ; somme : « utiliser la définition ») ; coquilles signalées (ERREUR) ; HP PT/PTSI |
| R154 | a ≡ b [n] entraîne a^j ≡ b^j [n] pour tout j ≥ 0 | propriété + preuve | L4:p9-10 | V.A.3 | garder L4 ; exposant noté j (k dans L4, voir notations.md) ; HP PT/PTSI |
| R155 | Critère de divisibilité par 9 | propriété + preuve | L2:p17,L4:p10 | V.A.3 | mixte ; donné comme exemple mais propriété générale démontrée : énoncé au corps, preuve à l'Annexe A ; HP PT/PTSI |
| R156 | 488 889 est divisible par 9 | exemple | L4:p10 | V.A.3 | garder L4 ; HP PT/PTSI |
| R157 | Calculer une puissance modulo n : calcul direct, puissances successives réduites, ou exposant écrit en base 2 | méthode | L4:p10 | V.A.3 | garder L4 ; méthode tirée des trois façons de l'exemple R158 ; HP PT/PTSI |
| R158 | Calcul de 2^21 modulo 37 (résultat 29), trois façons | exemple | L4:p10 | V.A.3 | garder L4 ; HP PT/PTSI |
| R159 | Inverse de a modulo n | définition | L2:p17 | V.B.1 | garder L2 ; HP PT/PTSI |
| R160 | a admet un inverse modulo n si et seulement si a ∧ n = 1 | proposition + preuve | L2:p17-18 | V.B.1 | garder L2 ; HP PT/PTSI |
| R161 | Déterminer un inverse modulo n par une relation de Bézout | méthode | L2:p18 | V.B.1 | garder L2 ; HP PT/PTSI |
| R162 | b inverse de a modulo n : ax ≡ c [n] équivaut à x ≡ bc [n] | proposition + preuve | L2:p18 | V.B.2 | garder L2 ; HP PT/PTSI |
| R163 | L'équation ax ≡ c [n] admet une unique solution modulo n | remarque | L2:p18 | V.B.2 | garder L2 ; énoncé à compléter : a inversible modulo n (contexte de R162) ; HP PT/PTSI |
| R164 | Résolution de 3x ≡ 2 [7] | exemple | L2:p18 | V.B.2 | garder L2 ; HP PT/PTSI |
| R165 | Équation ax ≡ c [n], a non nul, n ≥ 2 : solutions si et seulement si a ∧ n divise c ; solutions x_0 + ℓn/(a ∧ n), soit a ∧ n classes modulo n | proposition + preuve | L4:p11 | V.B.3 | garder L4 ; plus général que R162 et R163 (a ∧ n = 1) ; second membre noté c (b dans L4) ; HP PT/PTSI |
| R166 | Résolution de 9x ≡ 6 [24] : x = 6 + 8ℓ, soit trois classes modulo 24 | exemple | L4:p11 | V.B.3 | garder L4 ; HP PT/PTSI |
| R167 | Lecture en classes d'équivalence : 9, x, 6 vus comme classes modulo 24, trois classes solutions | remarque | L4:p11 | V.B.3 | garder L4 ; à rédiger après l'énoncé R165, avec renvoi à l'exemple R166 ; HP PT/PTSI |
| R168 | p premier : p divise le coefficient binomial (p, k) pour k de 1 à p-1 | proposition + preuve | L2:p18,24,L4:p12 | V.C.1 | mixte ; Prop. 33, point 1 de L2, lemme 3 de L4 ; énoncé de L4 à lire avec p premier ; principe de démonstration donné ; deux preuves : première L2 p24 (Gauss), deuxième L4 p12 (factorielles et lemme d'Euclide) ; HP PT/PTSI |
| R169 | p premier : (a + b)^p ≡ a^p + b^p [p] | proposition + preuve | L2:p18,24 | V.C.1 | garder L2 (Prop. 33, point 2) ; HP PT/PTSI |
| R170 | Petit théorème de Fermat : n^p ≡ n [p] | corollaire + preuve | L2:p18,24,L4:p12 | V.C.2 | mixte (énoncés identiques) ; principe de démonstration donné ; deux preuves : première L2 p24, deuxième L4 p12 (récurrence avec le binôme développé ; cas a ≤ 0 non détaillé, signalé) ; HP PT/PTSI |
| R171 | n non multiple de p premier : n^{p-1} ≡ 1 [p] | corollaire + preuve | L2:p18,24,L4:p12 | V.C.2 | mixte (énoncés identiques) ; preuve de L2 (aucune dans L4) ; principe de démonstration donné ; renvoi erroné signalé (ERREUR) ; HP PT/PTSI |
| R172 | Calcul de 14^3141 modulo 17 par le petit théorème de Fermat (résultat 12) | exemple | L4:p12 | V.C.2 | garder L4 ; HP PT/PTSI |
| R173 | Application au cryptage : deux nombres premiers secrets p et q, n = pq, clés par Euclide et Bézout, calculs modulo n, décodage par une variante du petit théorème de Fermat | remarque | L4:p1 | V.C.3 | garder L4 (préambule du chapitre), placé en fin de cours car il cite toutes les notions ; HP PT/PTSI |

# Passages sources

## L2 p. 17
## IV Congruences
### 1 Définition, compatibilité

*(Exo 17.7)*
**Définition 10.** Soit $n\in\mathbb{Z}$. On dit que deux entiers relatifs $a$ et $b$ sont **congrus modulo $n$** si $n$ divise $b-a$, c’est-à-dire s’il existe un entier $k\in\mathbb{Z}$ tel que $b=a+kn$. On écrit $a\equiv b\ [n]$.

Nous avons vu dans l’exemple 49 de la page 49 que la **congruence modulo $n$** est une relation d’équivalence sur $\mathbb{Z}$. Les classes d’équivalence sont appelées **classes de congruence modulo $n$**. Les relations de congruence modulo $n$ et modulo $-n$ sont évidemment identiques. Dans la suite, on peut donc supposer $n\in\mathbb{N}$.

**Proposition 29.** Soit $n\in\mathbb{N}^*$. Il existe exactement $n$ classes de congruence modulo $n$.
Plus précisément : $\forall k\in\mathbb{Z}\quad\exists!\,r\in[\![0,n-1]\!]\quad k\equiv r\ [n]$.

*Démonstration.* C’est le théorème de la division euclidienne. $\square$

*(Exo 17.8)*
**Proposition 30.** Soit $n\in\mathbb{N}$. La congruence modulo $n$ est **compatible** avec l’addition et la multiplication de $\mathbb{Z}$, ce qui signifie :
$$\forall(a,b,a',b')\in\mathbb{Z}^2\quad\begin{cases}a\equiv a'\ [n]\\ b\equiv b'\ [n]\end{cases}\implies\begin{cases}a+b\equiv a'+b'\ [n]\\ a\times b\equiv a'\times b'\ [n].\end{cases}$$

*Démonstration.* Supposons $a\equiv a'\ [n]$ et $b\equiv b'\ [n]$. Alors $a'-a$ et $b'-b$ sont des multiples de $n$ donc il en est de même de :
$$(a'+b')-(a+b)=(a'-a)+(b'-b)\quad\text{et}\quad a'b'-ab=a'(b'-b)+(a'-a)b.\qquad\square$$

**Ex. 16.** Soit $n$ un entier naturel qui s’écrit $\overline{a_k\dots a_1a_0}$ en base $10$, de sorte que :
$$n=a_0+10a_1+\cdots+10^ka_k.$$
Comme $10\equiv1\ [9]$, on a, par produit, $\forall i\in\mathbb{N}\quad10^i\equiv1\ [9]$.
Donc $n\equiv a_0+\cdots+a_k\ [9]$.
On obtient ainsi un critère de divisibilité par $9$ : un nombre entier est divisible par $9$ si, et seulement si, la somme de ses chiffres est divisible par $9$.

### 2 Inverse modulo $n$

**Définition 11.** Soit $(a,b)\in\mathbb{Z}^2$ et $n\in\mathbb{N}^*$. On dit que $b$ est **inverse de $a$ modulo $n$** si $ab\equiv1\ [n]$.

**Proposition 31.** Soit $(a,n)\in\mathbb{Z}\times\mathbb{N}^*$.
Alors $a$ admet un inverse modulo $n$ si, et seulement si, $a\wedge n=1$.

## L2 p. 18
*Démonstration.* L’entier $a$ admet un inverse modulo $n$ si, et seulement s’il existe $(q,b)\in\mathbb{Z}^2$ tel que $ab=1+nq$, ce qui, d’après le théorème de Bézout, équivaut à $a\wedge n=1$. $\square$

**Point méthode.** Conformément à la démonstration précédente, pour déterminer explicitement un inverse de $a$ modulo $n$ (sous réserve d’existence), on pourra expliciter une relation de Bézout pour le couple $(a,n)$.

**Proposition 32.** Soit $(a,b,c)\in\mathbb{Z}^3$ et $n\in\mathbb{N}^*$. On suppose que $b$ est inverse de $a$ modulo $n$. Alors :
$$\forall x\in\mathbb{Z}\quad ax\equiv c\ [n]\iff x\equiv bc\ [n].$$

*Démonstration.* Soit $x\in\mathbb{Z}$. Le sens direct découle du fait que si $ax\equiv c\ [n]$, alors, en multipliant de part et d’autre par $b$, on obtient $x\equiv bc\ [n]$. Le sens réciproque s’obtient de même en multipliant par $a$. $\square$

**Remarque.** L’équation $ax\equiv c\ [n]$ d’inconnue $x\in\mathbb{Z}$ admet donc une unique solution modulo $n$.

**Ex. 17.** On cherche à résoudre l’équation $3x\equiv2\ [7]$ d’inconnue $x\in\mathbb{Z}$.
Tout d’abord, on observe que $5$ est inverse de $3$ modulo $7$ puisque $3\times5=15\equiv1\ [7]$.
Ensuite, d’après la proposition 32, les solutions sont exactement les entiers relatifs congrus à $10$ modulo $7$ c’est-à-dire congrus à $3$ modulo $7$.

### 3 Petit théorème de Fermat

**Proposition 33.** Soit $p$ un nombre premier.
1. Pour tout $k\in[\![1,p-1]\!]$, le coefficient binomial $\dbinom{p}{k}$ est divisible par $p$.
2. Pour tout $(a,b)\in\mathbb{Z}^2$, on a $(a+b)^p\equiv a^p+b^p\ [p]$.

*(Démonstration page 664)*

*Principe de démonstration.* Exploiter la relation $k\binom{p}{k}=p\binom{p-1}{k-1}$.

**Corollaire 34 (Petit théorème de Fermat).** Pour tout nombre premier $p$ et tout entier relatif $n$, on a $n^p\equiv n\ [p]$.
*(Démonstration page 664)*

*Principe de démonstration.* Se ramener à $n\in\mathbb{N}$ puis faire une récurrence en utilisant $(n+1)^p\equiv n^p+1^p\ [p]$.

**Corollaire 35.** Soit $p$ un nombre premier et $n$ un entier non multiple de $p$. Alors $n^{p-1}\equiv1\ [p]$.
*(Démonstration page 664)*

*Principe de démonstration.* Introduire un entier $k$ tel que $nk\equiv1\ [p]$.

## L2 p. 24
**Proposition 33**
1. Si $k\in[\![1,p-1]\!]$, les égalités :
$$\binom{p}{k}=\frac{\overbrace{p(p-1)(p-2)\cdots}^{k\text{ facteurs}}}{k!}=\frac{p\,\overbrace{(p-1)(p-2)\cdots}^{k-1\text{ facteurs}}}{k\,(k-1)!}=\frac{p}{k}\binom{p-1}{k-1}$$
   donnent $k\binom{p}{k}=p\binom{p-1}{k-1}$ et prouvent donc que $p$ divise $k\binom{p}{k}$.
   Comme $p$ et $k$ sont premiers entre eux, le lemme de Gauss entraîne $p\mid\binom{p}{k}$.
2. C’est une conséquence immédiate de la formule du binôme de Newton :
$$(a+b)^p=a^p+\sum_{k=1}^{p-1}\binom{p}{k}a^kb^{p-k}+b^p\equiv a^p+b^p\ [p].$$

**Corollaire 34** Par compatibilité de la congruence avec la multiplication, la classe de $n^p$ modulo $p$ ne dépend que de la classe de $n$. Comme tout entier relatif est congru modulo $p$ à un entier naturel d’après la proposition 29 de la page 657, il suffit donc de prouver le résultat lorsque $n$ est un entier naturel.
Démontrons donc par récurrence la propriété $H_n$ : « $n^p\equiv n\ [p]$ ».
- $H_0$ est évident.
- Soit $n\in\mathbb{N}$ ; supposons $H_n$.
  Alors, d’après la proposition précédente $(n+1)^p\equiv n^p+1^p\equiv n^p+1\ [p]$ puis, d’après $H_n$ :
  $$(n+1)^p\equiv n+1\ [p].$$
  D’où $H_{n+1}$.

**Corollaire 35**
- Comme $n$ n’est pas multiple de $p$ premier, on a $n\wedge p=1$. D’après la proposition 32 de la page 658, il existe $k\in\mathbb{Z}$ tel que $nk\equiv1\ [p]$.
- En multipliant la relation $n^p\equiv n\ [p]$ par $k$ et en utilisant la compatibilité de la congruence avec la multiplication, on obtient $n^{p-1}\equiv1\ [p]$.

## L4 p. 1
Arithmétique


Vidéo  partie 1. Division euclidienne et pgcd
Vidéo  partie 2. Théorème de Bézout
Vidéo  partie 3. Nombres premiers
Vidéo  partie 4. Congruences
Fiche d’exercices  Arithmétique dans Z



Préambule
Une motivation : l’arithmétique est au cœur du cryptage des communications. Pour crypter un message on commence
par le transformer en un –ou plusieurs– nombres. Le processus de codage et décodage fait appel à plusieurs notions
de ce chapitre :
 • On choisit deux nombres premiers p et q que l’on garde secrets et on pose n = p × q. Le principe étant que même
   connaissant n il est très difficile de retrouver p et q (qui sont des nombres ayant des centaines de chiffres).
 • La clé secrète et la clé publique se calculent à l’aide de l’algorithme d’Euclide et des coefficients de Bézout.
 • Les calculs de cryptage se feront modulo n.
 • Le décodage fonctionne grâce à une variante du petit théorème de Fermat.



1. Division euclidienne et pgcd

1.1. Divisibilité et division euclidienne

   Définition 1.
   Soient a, b ∈ Z. On dit que b divise a et on note b|a s’il existe q ∈ Z tel que

                                                            a = bq.


Exemple 1.
 • 7|21 ; 6|48 ; a est pair si et seulement si 2|a.
 • Pour tout a ∈ Z on a a|0 et aussi 1|a.
 • Si a|1 alors a = +1 ou a = −1.
 • (a|b et b|a) =⇒ b = ±a
 • (a|b et b|c) =⇒ a|c
 • (a|b et a|c) =⇒ a|b + c

   Théorème 1 (Division euclidienne).
   Soit a ∈ Z et b ∈ N \ {0}. Il existe des entiers q, r ∈ Z tels que

                                              a = bq + r        et      0⩽r < b

   De plus q et r sont uniques.

## L4 p. 9
Exemple 12.
$$504 = 2^3 \times 3^2 \times 7, \quad 300 = 2^2 \times 3 \times 5^2.$$
Pour calculer le pgcd on réécrit ces décompositions :
$$504 = 2^3 \times 3^2 \times 5^0 \times 7^1, \quad 300 = 2^2 \times 3^1 \times 5^2 \times 7^0.$$
Le pgcd est le nombre obtenu en prenant le plus petit exposant de chaque facteur premier :
$$\mathrm{pgcd}(504,300) = 2^2 \times 3^1 \times 5^0 \times 7^0 = 12.$$
Pour le ppcm on prend le plus grand exposant de chaque facteur premier :
$$\mathrm{ppcm}(504,300) = 2^3 \times 3^2 \times 5^2 \times 7^1 = 12\,600$$

Mini-exercices.
1. Montrer que $n! + 1$ n'est divisible par aucun des entiers $2, 3, \ldots, n$. Est-ce toujours un nombre premier ?
2. Trouver tous les nombres premiers $\le 103$.
3. Décomposer $a = 2\,340$ et $b = 15\,288$ en facteurs premiers. Calculer leur pgcd et leur ppcm.
4. Décomposer 48 400 en produit de facteurs premiers. Combien 48 400 admet-il de diviseurs ?
5. Soient $a, b \ge 0$. À l'aide de la décomposition en facteurs premiers, reprouver la formule $\mathrm{pgcd}(a,b) \times \mathrm{ppcm}(a,b) = a \times b$.

4. Congruences

4.1. Définition

Définition 6.
Soit $n \ge 2$ un entier. On dit que $a$ est **congru** à $b$ **modulo** $n$, si $n$ divise $b - a$. On note alors
$$a \equiv b \pmod n.$$

On note aussi parfois $a = b \pmod n$ ou $a \equiv b[n]$. Une autre formulation est
$$\boxed{a \equiv b \pmod n \iff \exists k \in \mathbb{Z} \quad a = b + kn.}$$

Remarquez que $n$ divise $a$ si et seulement si $a \equiv 0 \pmod n$.

Proposition 6.
1. La relation « congru modulo $n$ » est une relation d'équivalence :
   - (Réflexivité) $a \equiv a \pmod n$,
   - (Symétrie) si $a \equiv b \pmod n$ alors $b \equiv a \pmod n$,
   - (Transitivité) si $a \equiv b \pmod n$ et $b \equiv c \pmod n$ alors $a \equiv c \pmod n$.
2. Si $a \equiv b \pmod n$ et $c \equiv d \pmod n$ alors $a + c \equiv b + d \pmod n$.
3. Si $a \equiv b \pmod n$ et $c \equiv d \pmod n$ alors $a \times c \equiv b \times d \pmod n$.
4. Si $a \equiv b \pmod n$ alors pour tout $k \ge 0$, $a^k \equiv b^k \pmod n$.

Exemple 13.
- $15 \equiv 1 \pmod 7$, $72 \equiv 2 \pmod 7$, $3 \equiv -11 \pmod 7$,
- $5x + 8 \equiv 3 \pmod 5$ pour tout $x \in \mathbb{Z}$,
- $11^{20xx} \equiv 1^{20xx} \equiv 1 \pmod{10}$, où $20xx$ est l'année en cours.

Démonstration.
1. Utiliser la définition.
2. Idem.

## L4 p. 10
3. Prouvons la propriété multiplicative : $a \equiv b \pmod n$ donc il existe $k \in \mathbb{Z}$ tel que $a = b + kn$ et $c \equiv d \pmod n$ donc il existe $\ell \in \mathbb{Z}$ tel que $c \equiv d + \ell n$. Alors $a \times c = (b + kn) \times (d + \ell n) = bd + (b\ell + dk + k\ell n)n$ qui est bien de la forme $bd + mn$ avec $m \in \mathbb{Z}$. Ainsi $ac \equiv bd \pmod n$.
4. C'est une conséquence du point précédent : avec $a = c$ et $b = d$ on obtient $a^2 \equiv b^2 \pmod n$. On continue par récurrence. $\square$

Exemple 14.
**Critère de divisibilité par 9.**
$$\boxed{\begin{gathered} N \text{ est divisible par 9 si et seulement si} \\ \text{la somme de ses chiffres est divisible par 9.} \end{gathered}}$$
Pour prouver cela nous utilisons les congruences. Remarquons d'abord que $9|N$ équivaut à $N \equiv 0 \pmod 9$ et notons aussi que $10 \equiv 1 \pmod 9$, $10^2 \equiv 1 \pmod 9$, $10^3 \equiv 1 \pmod 9$,...
Nous allons donc calculer $N$ modulo 9. Écrivons $N$ en base 10 : $N = \underline{a_k \cdots a_2 a_1 a_0}$ ($a_0$ est le chiffre des unités, $a_1$ celui des dizaines,...) alors $N = 10^k a_k + \cdots + 10^2 a_2 + 10^1 a_1 + a_0$. Donc
$$\begin{aligned} N &= 10^k a_k + \cdots + 10^2 a_2 + 10^1 a_1 + a_0 \\ &\equiv a_k + \cdots + a_2 + a_1 + a_0 \pmod 9 \end{aligned}$$
Donc $N$ est congru à la somme de ses chiffres modulo 9. Ainsi $N \equiv 0 \pmod 9$ si et seulement si la somme des chiffres vaut 0 modulo 9.
Voyons cela sur un exemple : $N = 488\,889$. Ici $a_0 = 9$ est le chiffre des unités, $a_1 = 8$ celui des dizaines,... Cette écriture décimale signifie $N = 4 \cdot 10^5 + 8 \cdot 10^4 + 8 \cdot 10^3 + 8 \cdot 10^2 + 8 \cdot 10 + 9$.
$$\begin{aligned} N &= 4 \cdot 10^5 + 8 \cdot 10^4 + 8 \cdot 10^3 + 8 \cdot 10^2 + 8 \cdot 10 + 9 \\ &\equiv 4 + 8 + 8 + 8 + 8 + 9 \pmod 9 \\ &\equiv 45 \pmod 9 \quad \text{et on refait la somme des chiffres de 45} \\ &\equiv 9 \pmod 9 \\ &\equiv 0 \pmod 9 \end{aligned}$$
Ainsi nous savons que 488 889 est divisible par 9 sans avoir effectué de division euclidienne.

Remarque.
Pour trouver un « bon » représentant de $a \pmod n$ on peut aussi faire la division euclidienne de $a$ par $n$ : $a = bn + r$ alors $a \equiv r \pmod n$ et $0 \le r < n$.

Exemple 15.
Les calculs bien menés avec les congruences sont souvent très rapides. Par exemple on souhaite calculer $2^{21} \pmod{37}$ (plus exactement on souhaite trouver $0 \le r < 37$ tel que $2^{21} \equiv r \pmod{37}$). Plusieurs méthodes :
1. On calcule $2^{21}$, puis on fait la division euclidienne de $2^{21}$ par 37, le reste est notre résultat. C'est laborieux !
2. On calcule successivement les $2^k$ modulo 37 : $2^1 \equiv 2 \pmod{37}$, $2^2 \equiv 4 \pmod{37}$, $2^3 \equiv 8 \pmod{37}$, $2^4 \equiv 16 \pmod{37}$, $2^5 \equiv 32 \pmod{37}$. Ensuite on n'oublie pas d'utiliser les congruences : $2^6 \equiv 64 \equiv 27 \pmod{37}$. $2^7 \equiv 2 \cdot 2^6 \equiv 2 \cdot 27 \equiv 54 \equiv 17 \pmod{37}$ et ainsi de suite en utilisant le calcul précédent à chaque étape. C'est assez efficace et on peut raffiner : par exemple on trouve $2^8 \equiv 34 \pmod{37}$ mais donc aussi $2^8 \equiv -3 \pmod{37}$ et donc $2^9 \equiv 2 \cdot 2^8 \equiv 2 \cdot (-3) \equiv -6 \equiv 31 \pmod{37}$,...
3. Il existe une méthode encore plus efficace, on écrit l'exposant 21 en base 2 : $21 = 2^4 + 2^2 + 2^0 = 16 + 4 + 1$. Alors $2^{21} = 2^{16} \cdot 2^4 \cdot 2^1$. Et il est facile de calculer successivement chacun de ces termes car les exposants sont des puissances de 2. Ainsi $2^8 \equiv (2^4)^2 \equiv 16^2 \equiv 256 \equiv 34 \equiv -3 \pmod{37}$ et $2^{16} \equiv \left(2^8\right)^2 \equiv (-3)^2 \equiv 9 \pmod{37}$. Nous obtenons $2^{21} \equiv 2^{16} \cdot 2^4 \cdot 2^1 \equiv 9 \times 16 \times 2 \equiv 288 \equiv 29 \pmod{37}$.

## L4 p. 11
4.2. Équation de congruence $ax \equiv b \pmod n$

Proposition 7.
Soit $a \in \mathbb{Z}^*$, $b \in \mathbb{Z}$ fixés et $n \ge 2$. Considérons l'équation $\boxed{ax \equiv b \pmod n}$ d'inconnue $x \in \mathbb{Z}$ :
1. Il existe des solutions si et seulement si $\mathrm{pgcd}(a,n)|b$.
2. Les solutions sont de la forme $x = x_0 + \ell \frac{n}{\mathrm{pgcd}(a,n)}$, $\ell \in \mathbb{Z}$ où $x_0$ est une solution particulière. Il existe donc $\mathrm{pgcd}(a,n)$ classes de solutions.

Exemple 16.
Résolvons l'équation $9x \equiv 6 \pmod{24}$. Comme $\mathrm{pgcd}(9,24) = 3$ divise 6 la proposition ci-dessus nous affirme qu'il existe des solutions. Nous allons les calculer. (Il est toujours préférable de refaire rapidement les calculs que d'apprendre la formule). Trouver $x$ tel que $9x \equiv 6 \pmod{24}$ est équivalent à trouver $x$ et $k$ tels que $9x = 6 + 24k$. Mis sous la forme $9x - 24k = 6$ il s'agit alors d'une équation que nous avons étudiée en détails (voir section 2.3). Il y a bien des solutions car $\mathrm{pgcd}(9,24) = 3$ divise 6. En divisant par le pgcd on obtient l'équation équivalente :
$$3x - 8k = 2.$$
Pour le calcul du pgcd et d'une solution particulière nous utilisons normalement l'algorithme d'Euclide et sa remontée. Ici il est facile de trouver une solution particulière $(x_0 = 6, k_0 = 2)$ à la main.
On termine comme pour les équations de la section 2.3. Si $(x,k)$ est une solution de $3x - 8k = 2$ alors par soustraction on obtient $3(x - x_0) - 8(k - k_0) = 0$ et on trouve $x = x_0 + 8\ell$, avec $\ell \in \mathbb{Z}$ (le terme $k$ ne nous intéresse pas). Nous avons donc trouvé les $x$ qui sont solutions de $3x - 8k = 2$, ce qui équivaut à $9x - 24k = 6$, ce qui équivaut encore à $9x \equiv 6 \pmod{24}$. Les solutions sont de la forme $x = 6 + 8\ell$. On préfère les regrouper en 3 classes modulo 24 :
$$x_1 = 6 + 24m, \quad x_2 = 14 + 24m, \quad x_3 = 22 + 24m \quad \text{avec } m \in \mathbb{Z}.$$

Remarque.
Expliquons le terme de « classe » utilisé ici. Nous avons considéré ici que l'équation $9x \equiv 6 \pmod{24}$ est une équation d'entiers. On peut aussi considérer que $9, x, 6$ sont des classes d'équivalence modulo 24, et l'on noterait alors $\overline{9}\,\overline{x} = \overline{6}$. On trouverait comme solutions trois classes d'équivalence :
$$\overline{x_1} = \overline{6}, \quad \overline{x_2} = \overline{14}, \quad \overline{x_3} = \overline{22}.$$

Démonstration.
1.
$$\begin{aligned} & x \in \mathbb{Z} \text{ est un solution de l'équation } ax \equiv b \pmod n \\ \iff\ & \exists k \in \mathbb{Z} \quad ax = b + kn \\ \iff\ & \exists k \in \mathbb{Z} \quad ax - kn = b \\ \iff\ & \mathrm{pgcd}(a,n)|b \quad \text{par la proposition 1} \end{aligned}$$
Nous avons juste transformé notre équation $ax \equiv b \pmod n$ en une équation $ax - kn = b$ étudiée auparavant (voir section 2.3), seules les notations changent : $au + bv = c$ devient $ax - kn = b$.
2. Supposons qu'il existe des solutions. Nous allons noter $d = \mathrm{pgcd}(a,n)$ et écrire $a = da'$, $n = dn'$ et $b = db'$ (car par le premier point $d|b$). L'équation $ax - kn = b$ d'inconnues $x, k \in \mathbb{Z}$ est alors équivalente à l'équation $a'x - kn' = b'$, notée $(\star)$. Nous savons résoudre cette équation (voir de nouveau la proposition 1), si $(x_0,k_0)$ est une solution particulière de $(\star)$ alors on connaît tous les $(x,k)$ solutions. En particulier $x = x_0 + \ell n'$ avec $\ell \in \mathbb{Z}$ (les $k$ ne nous intéressent pas ici).
Ainsi les solutions $x \in \mathbb{Z}$ sont de la forme $x = x_0 + \ell \frac{n}{\mathrm{pgcd}(a,n)}$, $\ell \in \mathbb{Z}$ où $x_0$ est une solution particulière de $ax \equiv b \pmod n$. Et modulo $n$ cela donne bien $\mathrm{pgcd}(a,n)$ classes distinctes. $\square$

## L4 p. 12
4.3. Petit théorème de Fermat

Théorème 4 (Petit théorème de Fermat).
Si $p$ est un nombre premier et $a \in \mathbb{Z}$ alors
$$\boxed{a^p \equiv a \pmod p}$$

Corollaire 4.
Si $p$ ne divise pas $a$ alors
$$\boxed{a^{p-1} \equiv 1 \pmod p}$$

Lemme 3.
$p$ divise $\binom{p}{k}$ pour $1 \le k \le p-1$, c'est-à-dire $\binom{p}{k} \equiv 0 \pmod p$.

Démonstration. $\binom{p}{k} = \frac{p!}{k!(p-k)!}$ donc $p! = k!(p-k)!\binom{p}{k}$. Ainsi $p|k!(p-k)!\binom{p}{k}$. Or comme $1 \le k \le p-1$ alors $p$ ne divise pas $k!$ (sinon $p$ divise l'un des facteurs de $k!$ mais il sont tous $< p$). De même $p$ ne divise pas $(p-k)!$, donc par le lemme d'Euclide $p$ divise $\binom{p}{k}$. $\square$

Preuve du théorème. Nous le montrons par récurrence pour les $a \ge 0$.
- Si $a = 0$ alors $0 \equiv 0 \pmod p$.
- Fixons $a \ge 0$ et supposons que $a^p \equiv a \pmod p$. Calculons $(a+1)^p$ à l'aide de la formule du binôme de Newton :
$$(a+1)^p = a^p + \binom{p}{p-1} a^{p-1} + \binom{p}{p-2} a^{p-2} + \cdots + \binom{p}{1} + 1$$
Réduisons maintenant modulo $p$ :
$$\begin{aligned} (a+1)^p &\equiv a^p + \binom{p}{p-1} a^{p-1} + \binom{p}{p-2} a^{p-2} + \cdots + \binom{p}{1} + 1 \pmod p \\ &\equiv a^p + 1 \pmod p \quad \text{grâce au lemme 3} \\ &\equiv a + 1 \pmod p \quad \text{à cause de l'hypothèse de récurrence} \end{aligned}$$
- Par le principe de récurrence nous avons démontré le petit théorème de Fermat pour tout $a \ge 0$. Il n'est pas dur d'en déduire le cas des $a \le 0$. $\square$

Exemple 17.
Calculons $14^{3141} \pmod{17}$. Le nombre 17 étant premier on sait par le petit théorème de Fermat que $14^{16} \equiv 1 \pmod{17}$. Écrivons la division euclidienne de 3141 par 16 :
$$3141 = 16 \times 196 + 5.$$
Alors
$$\begin{aligned} 14^{3141} &\equiv 14^{16 \times 196 + 5} \equiv 14^{16 \times 196} \times 14^5 \\ &\equiv \left(14^{16}\right)^{196} \times 14^5 \equiv 1^{196} \times 14^5 \\ &\equiv 14^5 \pmod{17} \end{aligned}$$
Il ne reste plus qu'à calculer $14^5$ modulo 17. Cela peut se faire rapidement : $14 \equiv -3 \pmod{17}$ donc $14^2 \equiv (-3)^2 \equiv 9 \pmod{17}$, $14^3 \equiv 14^2 \times 14 \equiv 9 \times (-3) \equiv -27 \equiv 7 \pmod{17}$, $14^5 \equiv 14^2 \times 14^3 \equiv 9 \times 7 \equiv 63 \equiv 12 \pmod{17}$. Conclusion : $14^{3141} \equiv 14^5 \equiv 12 \pmod{17}$.

Mini-exercices.
1. Calculer les restes modulo 10 de $122 + 455$, $122 \times 455$, $122^{455}$. Mêmes calculs modulo 11, puis modulo 12.
2. Prouver qu'un entier est divisible par 3 si et seulement si la somme de ses chiffres est divisible par 3.
3. Calculer $3^{10} \pmod{23}$.
4. Calculer $3^{100} \pmod{23}$.
