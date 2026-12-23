# Partie V : lignes du tableau

| R105 | Entiers congrus modulo n ; notation a ≡ b [n] | définition | L2:p17 | V.A.1 | garder L2 ; HP PT/PTSI |
| R106 | La congruence modulo n est une relation d'équivalence sur ℤ ; classes de congruence ; modulo n et modulo -n identiques | propriété + définition | L2:p17 | V.A.1 | garder L2 ; pas de preuve dans la source (renvoi à un autre chapitre, à retirer) ; HP PT/PTSI |
| R107 | Il existe exactement n classes modulo n ; tout k est congru à un unique r de 0 à n-1 | proposition + preuve | L2:p17 | V.A.2 | garder L2 ; HP PT/PTSI |
| R108 | Compatibilité de la congruence avec l'addition et la multiplication | proposition + preuve | L2:p17 | V.A.3 | garder L2 ; coquille signalée (ERREUR) ; HP PT/PTSI |
| R109 | Critère de divisibilité par 9 | exemple + preuve | L2:p17 | V.A.3 | garder L2 (Ex. 16, avec le résultat général) ; HP PT/PTSI |
| R110 | Inverse de a modulo n | définition | L2:p17 | V.B.1 | garder L2 ; HP PT/PTSI |
| R111 | a admet un inverse modulo n si et seulement si a ∧ n = 1 | proposition + preuve | L2:p17-18 | V.B.1 | garder L2 ; HP PT/PTSI |
| R112 | Déterminer un inverse modulo n par une relation de Bézout | méthode | L2:p18 | V.B.1 | garder L2 ; HP PT/PTSI |
| R113 | b inverse de a modulo n : ax ≡ c [n] équivaut à x ≡ bc [n] | proposition + preuve | L2:p18 | V.B.2 | garder L2 ; HP PT/PTSI |
| R114 | L'équation ax ≡ c [n] admet une unique solution modulo n | remarque | L2:p18 | V.B.2 | garder L2 ; énoncé à compléter : a inversible modulo n (contexte de R113) ; HP PT/PTSI |
| R115 | Résolution de 3x ≡ 2 [7] | exemple | L2:p18 | V.B.2 | garder L2 ; HP PT/PTSI |
| R116 | p premier : p divise le coefficient binomial (p, k) pour k de 1 à p-1 | proposition + preuve | L2:p18,24 | V.C.1 | garder L2 (Prop. 33, point 1) ; principe de démonstration donné ; HP PT/PTSI (preuve par Gauss) |
| R117 | p premier : (a + b)^p ≡ a^p + b^p [p] | proposition + preuve | L2:p18,24 | V.C.1 | garder L2 (Prop. 33, point 2) ; HP PT/PTSI |
| R118 | Petit théorème de Fermat : n^p ≡ n [p] | corollaire + preuve | L2:p18,24 | V.C.2 | garder L2 ; principe de démonstration donné ; HP PT/PTSI |
| R119 | n non multiple de p premier : n^{p-1} ≡ 1 [p] | corollaire + preuve | L2:p18,24 | V.C.2 | garder L2 ; principe de démonstration donné ; renvoi erroné signalé (ERREUR) ; HP PT/PTSI |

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
