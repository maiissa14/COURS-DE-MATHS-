# Partie III : lignes du tableau

| R63 | Existence de coefficients de Bézout : au + bv = a ∧ b | théorème + définition + preuve | L2:p6,20,L4:p4 | III.A.1 | mixte (énoncés identiques) ; preuve de L2 ; L4 dit seulement que la preuve découle de l'algorithme d'Euclide ; principe de démonstration donné ; HP PT/PTSI |
| R64 | Non-unicité des coefficients de Bézout : (u - b, v + a) convient aussi | remarque | L2:p6,L4:p4 | III.A.1 | garder L2 (L4 l'affirme sans justification) ; HP PT/PTSI |
| R65 | d divise a et d divise b entraînent d divise a ∧ b | corollaire + preuve | L4:p4-5 | III.A.1 | garder L4 ; même implication que dans R35 et R43, gardée à part car démontrée par Bézout pour des entiers relatifs ; énoncé sans mention ; démonstration HP PT/PTSI (utilise Bézout) |
| R66 | 4 divise 16 et 24, donc 4 divise 16 ∧ 24 = 8 | exemple | L4:p4 | III.A.1 | garder L4 |
| R67 | Obtention des coefficients de Bézout en remontant l'algorithme d'Euclide (algorithme général a_0, ..., a_N) | méthode | L2:p6-7,L4:p4 | III.A.2 | mixte : algorithme général de L2, présentation en deux colonnes « de bas en haut » de L4 ; HP PT/PTSI |
| R68 | Remontée de l'algorithme : reformater chaque ligne avant de remplacer le reste suivant ; vérifier le résultat final | remarque | L4:p4 | III.A.2 | garder L4 ; l'illustration sur 600 et 124 va avec R71 ; HP PT/PTSI |
| R69 | Coefficients de Bézout de 19 et 7 | exemple | L2:p7 | III.A.2 | garder L2 ; lettre d = reste, à annoncer (voir notations.md) ; HP PT/PTSI |
| R70 | Schéma de la remontée de l'algorithme d'Euclide pour 19 et 7 | figure | L2:p7 | III.A.2 | figure à extraire, dans l'exemple R69 (Annexe B) ; HP PT/PTSI |
| R71 | Coefficients de Bézout de 600 et 124 : 600 × 6 + 124 × (-29) = 4 | exemple | L4:p4 | III.A.2 | garder L4 ; HP PT/PTSI |
| R72 | Flèche en U : descente puis remontée de l'algorithme d'Euclide pour 600 et 124 | figure | L4:p4 | III.A.2 | figure à extraire, dans l'exemple R71 (Annexe B) ; HP PT/PTSI |
| R73 | Coefficients de Bézout de 9945 et 3003 : 9945 × (-16) + 3003 × 53 = 39 | exemple | L4:p4 | III.A.2 | garder L4 : le résultat est donné, deux lignes de la remontée sont laissées en pointillés, ne pas les compléter ; HP PT/PTSI |
| R74 | Flèche en U : descente puis remontée de l'algorithme d'Euclide pour 9945 et 3003 | figure | L4:p4 | III.A.2 | figure à extraire, dans l'exemple R73 (Annexe B) ; HP PT/PTSI |
| R75 | Entiers premiers entre eux : a ∧ b = 1 | définition | L2:p8,L4:p3 | III.B.1 | mixte (même définition) |
| R76 | a et b premiers entre eux : tout diviseur de a est premier avec tout diviseur de b | propriété | L2:p8 | III.B.1 | garder L2 ; dite « immédiate », pas de preuve dans la source |
| R77 | Identité de Bézout : a et b premiers entre eux si et seulement s'il existe (u,v) ∈ ℤ² avec au + bv = 1 | théorème + preuve | L2:p8,20,L4:p5 | III.B.1 | mixte (énoncés identiques) ; deux preuves : première L2 p20, deuxième L4 p5 (réciproque par « a ∧ b divise 1 ») ; HP PT/PTSI |
| R78 | Deux entiers consécutifs sont premiers entre eux | exemple | L2:p8,L4:p3 | III.B.1 | mixte ; énoncé sans mention ; deux justifications : première L4 p3 (diviseur commun, sans Bézout, sans mention), deuxième L2 p8 (identité de Bézout), démonstration HP PT/PTSI |
| R79 | au + bv = d n'entraîne pas d = a ∧ b : on sait seulement que a ∧ b divise d | mise en garde | L4:p5 | III.B.1 | garder L4 ; HP PT/PTSI |
| R80 | 12 × 1 + 8 × 3 = 36 alors que 12 ∧ 8 = 4 | exemple | L4:p5 | III.B.1 | garder L4 ; HP PT/PTSI (illustre R79) |
| R81 | d = a ∧ b : il existe a' et b' premiers entre eux tels que a = da', b = db' | proposition + preuve | L2:p8,20,L4:p3 | III.B.2 | mixte ; L4 le donne en exemple (Ex. 7), sans preuve ; énoncé sans mention ; principe de démonstration donné ; démonstration HP PT/PTSI (utilise Bézout) |
| R82 | Écriture sous forme irréductible d'une fraction a/b, (a,b) ∈ ℕ × ℕ* ; a' ∧ b' = 1 par maximalité du PGCD | exemple + définition + preuve | L1:p4 | III.B.2 | garder L1 ; propriété générale démontrée : énoncé et définition de « fraction irréductible » au corps, preuve à l'Annexe A ; preuve sans Bézout, sans mention |
| R83 | Se ramener à deux entiers premiers entre eux en divisant par a ∧ b | méthode | L2:p8,L4:p3 | III.B.2 | mixte |
| R84 | Réciproque : a = ka', b = kb', a' ∧ b' = 1, k ∈ ℕ* : a ∧ b = k | remarque | L2:p8 | III.B.2 | garder L2 ; découle de R38 |
| R85 | a ∧ b = a ∧ c = 1 entraîne a ∧ (bc) = 1 | proposition + preuve | L2:p8,21 | III.B.3 | garder L2 ; principe de démonstration donné ; HP PT/PTSI |
| R86 | Un produit est premier avec a si et seulement si chacun de ses facteurs l'est | corollaire + preuve | L2:p8,21 | III.B.3 | garder L2 ; principe de démonstration donné ; HP PT/PTSI |
| R87 | a et b premiers entre eux : a^m ∧ b^n = 1 pour tout (m,n) ∈ ℕ² | corollaire | L2:p8 | III.B.3 | garder L2 ; pas de preuve dans la source ; HP PT/PTSI |
| R88 | PGCD d'une famille finie non nulle (a_1, ..., a_k) d'entiers relatifs | définition | L2:p9 | III.C.1 | garder L2 ; HP PT/PTSI |
| R89 | Famille finie : existence du PGCD ; cas k = 1 ; on peut supprimer les a_i nuls | remarque | L2:p9 | III.C.1 | garder L2 ; HP PT/PTSI |
| R90 | 𝒟(d) est l'intersection des 𝒟(a_i) | proposition + preuve | L2:p9,21 | III.C.1 | garder L2 ; principe de démonstration donné ; HP PT/PTSI |
| R91 | Notation a_1 ∧ ... ∧ a_k et calcul du PGCD par récurrence | notation + propriété | L2:p9 | III.C.1 | garder L2 ; coquille signalée (ERREUR) ; HP PT/PTSI |
| R92 | Identité de Bézout pour k entiers : d = a_1 u_1 + ... + a_k u_k | proposition + preuve | L2:p9,21 | III.C.2 | garder L2 ; principe de démonstration donné ; deux erreurs signalées dans la preuve ; HP PT/PTSI |
| R93 | Entiers premiers entre eux dans leur ensemble | définition | L2:p10 | III.C.3 | garder L2 ; énoncé à compléter : k ∈ ℕ* et famille non toute nulle (contexte de R88) ; HP PT/PTSI |
| R94 | Ne pas confondre avec « premiers entre eux deux à deux » (définition) ; deux à deux entraîne dans leur ensemble, réciproque fausse | mise en garde + définition | L2:p10 | III.C.3 | garder L2 ; HP PT/PTSI |
| R95 | 6, 10 et 15 : premiers entre eux dans leur ensemble, pas deux à deux | exemple | L2:p10 | III.C.3 | garder L2 ; HP PT/PTSI |
| R96 | Identité de Bézout : premiers entre eux dans leur ensemble si et seulement si la somme des u_i a_i vaut 1 | proposition + preuve | L2:p10 | III.C.3 | garder L2 ; HP PT/PTSI |
| R97 | Lemme de Gauss : a divise bc et a ∧ b = 1 entraînent a divise c | théorème + preuve | L2:p12,22,L4:p5 | III.D.1 | mixte (énoncés identiques, preuves identiques) ; principe de démonstration donné ; HP PT/PTSI |
| R98 | 4 divise 7c et 4 ∧ 7 = 1, donc 4 divise c | exemple | L4:p5 | III.D.1 | garder L4 ; HP PT/PTSI |
| R99 | Forme irréductible d'un rationnel : existence, toute autre écriture est multiple, unicité | proposition + définition + preuve | L2:p12,22 | III.D.2 | garder L2 ; trois points à garder ; principe de démonstration donné ; HP PT/PTSI (repose sur Gauss) |
| R100 | a et b naturels non nuls premiers entre eux : a ∨ b = ab, et a divise n et b divise n entraînent ab divise n | proposition + preuve | L2:p12,22 | III.D.3 | garder L2 ; énoncé pour n ∈ ℤ, preuve pour n ∈ ℕ (ERREUR signalée) ; énoncé sans mention ; démonstration HP PT/PTSI (utilise Gauss) |
| R101 | (a ∨ b)(a ∧ b) = ab pour a, b naturels non nuls | proposition + preuve | L2:p12,16,22 | III.D.3 | garder L2 ; énoncé sans mention ; deux preuves : première (p22, par R100, démonstration HP PT/PTSI), deuxième (Ex. 14 p16, par les exposants min et max, sans mention, renvoyer à R139) |
| R102 | (a ∧ b)(a ∨ b) = valeur absolue de ab, pour deux entiers relatifs non tous les deux nuls | proposition + preuve | L4:p6 | III.D.3 | garder L4 ; ligne séparée de R101 (cadre ℤ) ; preuve de L4 rédigée pour a > 0 et b > 0 ; si a = 0 ou b = 0, convention R53 ; énoncé sans mention ; démonstration HP PT/PTSI (utilise Gauss) |
| R103 | Équation ax + by = c dans ℤ² : solutions si et seulement si a ∧ b divise c ; forme (x_0 + αk, y_0 + βk), k ∈ ℤ | proposition | L4:p5 | III.E.1 | garder L4 ; énoncé à compléter : (a, b) ≠ (0, 0) ; pas de preuve générale dans la source (point 1 « conséquence de Bézout », point 2 vu sur l'exemple R105) : ne pas en écrire ; HP PT/PTSI |
| R104 | Résoudre ax + by = c en trois étapes : existence par l'algorithme d'Euclide, solution particulière par la remontée, toutes les solutions par différence, simplification par le PGCD et lemme de Gauss | méthode | L4:p5-6 | III.E.2 | garder L4 ; méthode tirée des étapes nommées de l'exemple R105 ; garder l'avertissement « ne pas oublier de simplifier par le PGCD » et la vérification finale avec une valeur de k ; HP PT/PTSI |
| R105 | Résolution de 161x + 368y = 115 : (35 - 16k, -15 + 7k), k ∈ ℤ | exemple | L4:p5-6 | III.E.2 | garder L4 ; HP PT/PTSI |

# Passages sources

## L1 p. 4
**Ex. 3. Écriture sous forme irréductible d'une fraction**
Soit $(a,b) \in \mathbb{N} \times \mathbb{N}^*$, $d = a \wedge b$ et $(a', b') \in \mathbb{N} \times \mathbb{N}^*$ tel que :
$$a = a'd \quad\text{et}\quad b = b'd.$$
L'entier $d$ étant non nul, on a $\frac{a}{b} = \frac{a'}{b'}$. Par ailleurs, $a' \wedge b'$ est un diviseur commun à $a'$ et $b'$ donc $(a' \wedge b')d$ est un diviseur commun à $a$ et $b$. Par maximalité de $d$, il vient $a' \wedge b' = 1$.
On dit de $\frac{a'}{b'}$ que c'est une **fraction irréductible**.

Soit $a$ et $b$ deux entiers naturels non nuls.
L'ensemble des multiples strictement positifs communs à $a$ et $b$ est une partie de $\mathbb{N}$, non vide car elle contient $ab$, ce qui justifie l'existence de son plus petit élément.

**Définition 3**
Le **PPCM** de deux entiers naturels non nuls $a$ et $b$, noté $a \vee b$, est le plus petit des multiples *strictement positifs* communs à $a$ et $b$.

2 Algorithme d'Euclide

**Lemme 3**
Soit $a$, $b$ deux entiers naturels, avec $b \neq 0$. On suppose $a = bq + r$, avec $q$ et $r$ des entiers naturels.
Alors $\mathcal{D}(a) \cap \mathcal{D}(b) = \mathcal{D}(b) \cap \mathcal{D}(r)$ et, en particulier, $a \wedge b = b \wedge r$.
Démonstration page 658

L'**algorithme d'Euclide**, donné ci-contre en Python, permet de calculer un PGCD à l'aide du lemme 3 et de la division euclidienne : si $b$ est non nul, le PGCD de $a$ et $b$ est le même que celui de $b$ et du reste $r$ de la division euclidienne de $a$ par $b$. Il suffit donc de remplacer $(a,b)$ par $(b,r)$ et de recommencer.

```python
def pgcd(a,b):
   while b != 0:
      (a,b) = (b,a%b)
   return a
```

**Remarques**
- La terminaison de l'algorithme est assurée par le fait que la variable entière $b$ est positive à partir de la première itération, diminue strictement à chaque itération et donc finit par s'annuler.
- Le PGCD est alors le dernier reste non nul.

**Ex. 4.** Calculons $782 \wedge 221$ en utilisant l'algorithme d'Euclide.
On a les divisions euclidiennes successives suivantes :
$$782 = 3 \times 221 + 119, \quad 221 = 119 + 102, \quad 119 = 102 + 17 \quad\text{et}\quad 102 = 6 \times 17 + 0.$$
On en déduit :
$$782 \wedge 221 = 221 \wedge 119 = 119 \wedge 102 = 102 \wedge 17 = 17 \wedge 0 = 17.$$

## L2 p. 6
**Remarques**
- Lorsque $b=0$, on n’effectue aucune division et le résultat obtenu est bien $a=a\wedge0$.
- Lorsque $a<b$, la première division donne $a$ pour reste et l’algorithme commence donc par échanger $a$ et $b$. Par la suite, on a toujours $a>b$.
- La terminaison de l’algorithme est assurée par le fait que la variable entière $b$ diminue strictement à chaque itération et donc finit par s’annuler.
- Le PGCD est alors le dernier reste non nul.

### 4 Extension au cas des entiers relatifs

Les diviseurs et les multiples d’un entier $a$ sont les mêmes que ceux de $-a$. On peut donc étendre les définitions des PGCD aux entiers relatifs de la façon suivante.

**Définition 3.** Soit $a$ et $b$ deux entiers relatifs.
Le PGCD de $a$ et $b$, noté $a\wedge b$, est le PGCD de $|a|$ et $|b|$.

On conserve de façon évidente le résultat fondamental suivant : si $a$ et $b$ sont deux entiers relatifs, leur PGCD est l’unique entier naturel $d$ tel que $\mathcal{D}(d)=\mathcal{D}(a)\cap\mathcal{D}(b)$, c’est-à-dire tel que $d$ divise $a$ et $b$ et :
$$\forall n\in\mathbb{Z}\quad (n\mid a \text{ et } n\mid b)\implies n\mid d.$$

### 5 Coefficients de Bézout

**Théorème 8.** Soit $a$ et $b$ deux entiers relatifs. Il existe des entiers relatifs $u$ et $v$ tels que :
$$au+bv=a\wedge b.$$
Un tel $(u,v)$ est appelé un couple de **coefficients de Bézout** de $a$ et $b$.
*(Démonstration page 660)*

*Principe de démonstration.* Quitte à remplacer $a$ par $|a|$ et $b$ par $|b|$, il suffit de traiter le cas où $a$ et $b$ sont des entiers naturels. On démontre l’existence de $u$ et $v$ par une récurrence sur $b$ similaire à celle du théorème 6 de la page 644 : si $a=bq+r$ et si l’on dispose d’un couple $(u',v')$ tel que $bu'+rv'=d$, où $d=a\wedge b=b\wedge r$, alors on trouve facilement $u$ et $v$ tels que $au+bv=d$.

**Remarque.** Il n’y a pas unicité d’un tel couple de coefficients de Bézout. En effet, si $(u,v)$ est un tel couple, alors $(u-b,v+a)$ en est un autre car $a(u-b)+b(v+a)=d$.

*(Exo 17.1)*
#### Obtention des coefficients de Bézout par l’algorithme d’Euclide

Comme on l’a vu dans la démonstration précédente, lorsque l’on connaît un couple de coefficients de Bézout de $b$ et $r$, avec $a=bq+r$, on connaît un couple de coefficients de Bézout de $a$ et $b$.
Dans l’algorithme d’Euclide, il suffit donc de remonter les calculs en partant de la fin.

## L2 p. 7
**Ex. 3.** Soit $a=19$ et $b=7$.
- La première division euclidienne s’écrit $a=bq_1+c$, avec $q_1=2$ et $c=5$.
- La deuxième est $b=cq_2+d$, avec $q_2=1$ et $d=2$.
- Enfin, $c=dq_3+e$, avec $q_3=2$ et $e=1$.

Le PGCD de $a$ et $b$ est donc $1$.
- On écrit alors $1=c-2d$.
- Mais, $d=b-c$, ce qui donne $1=c-2(b-c)=-2b+3c$.
- Enfin, $c=a-2b$, donc $1=-2b+3(a-2b)=3a-8b$.

[FIGURE p.7 : schéma de remontée de l'algorithme d'Euclide. Colonne gauche (flèche vers le bas) : 19 = 2×7 + ⑤ ; 7 = 1×5 + ② ; 5 = 2×2 + 1. Colonne droite (flèche vers le haut) : 1 = 3×19 − 8×7 ; 1 = −2×7 + 3×⑤ ; 1 = 1×5 − 2×②. Des traits relient les restes entourés de gauche à ceux de droite.]

(Dans les équations de droite, on remplace l’entier entouré par la valeur tirée de l’équation de gauche correspondante.)

Pour généraliser l’exemple, notons $(a_0,a_1,a_2,a_3,a_4)$ à la place de $(a,b,c,d,e)$. Les divisions euclidiennes s’écrivent alors :
$$a_0=q_1a_1+a_2 \qquad a_1=q_2a_2+a_3 \quad\text{et}\quad a_2=q_3a_3+a_4.$$
Pour trouver le PGCD et un couple de coefficients de Bézout de deux entiers $a$ et $b$, on peut utiliser l’algorithme suivant. On pose $a_0=a$, $a_1=b$ et l’on effectue les divisions euclidiennes successives de $a_{k-1}$ par $a_k$ jusqu’à obtenir un reste nul :
$$\begin{aligned}
a_0&=q_1a_1+a_2\\
a_1&=q_2a_2+a_3\\
&\ \ \vdots\\
a_{N-3}&=q_{N-2}a_{N-2}+a_{N-1}\\
a_{N-2}&=q_{N-1}a_{N-1}+a_N\\
a_{N-1}&=q_Na_N+a_{N+1}\qquad\text{avec}\quad a_{N+1}=0.
\end{aligned}$$
Le PGCD de $a$ et $b$ est donc $d=a_N$ ; l’avant-dernière équation donne immédiatement $a_N=a_{N-2}-q_{N-1}a_{N-1}$ soit :
$$d=u_{N-1}a_{N-2}+v_{N-1}a_{N-1}\quad\text{avec}\quad (u_{N-1},v_{N-1})=(1,-q_{N-1}).$$
En utilisant l’équation précédente, on peut exprimer $a_{N-1}$ en fonction de $a_{N-3}$ et $a_{N-2}$, ce qui donne une nouvelle relation du type $d=u_{N-2}a_{N-3}+v_{N-2}a_{N-2}$. De proche en proche, on arrive ainsi à la relation de Bézout $d=u_1a_0+v_1a_1$ que l’on cherchait.

## L2 p. 8
### 6 Entiers premiers entre eux

**Définition 4.** Les entiers relatifs $a$ et $b$ sont **premiers entre eux** si le seul diviseur positif commun à $a$ et $b$ est $1$, c’est-à-dire si $a\wedge b=1$.

Il est immédiat que si deux entiers $a$ et $b$ sont premiers entre eux, alors tout diviseur de $a$ est premier avec tout diviseur de $b$.

**Théorème 9 (Identité de Bézout).** Les entiers relatifs $a$ et $b$ sont premiers entre eux si, et seulement s’il existe $(u,v)\in\mathbb{Z}^2$ tel que $au+bv=1$.
*(Démonstration page 660)*

**Ex. 4.** Deux entiers consécutifs sont premiers entre eux. En effet, si $n\in\mathbb{Z}$, on peut écrire :
$$1=1\times(n+1)+(-1)\times n,$$
ce qui constitue une identité de Bézout et permet de conclure.

**Proposition 10.** Soit $(a,b)\in\mathbb{Z}^2$ et $d=a\wedge b$.
Alors il existe deux entiers $a'$ et $b'$ premiers entre eux tels que $a=da'$ et $b=db'$.
*(Démonstration page 660)*

*Principe de démonstration.* L’existence est immédiate. Pour montrer que $a'$ et $b'$ sont premiers entre eux, on utilise une relation de Bézout entre $a$ et $b$.

*(Exo 17.2)*
**Point méthode.** Soit $a$ et $b$ deux entiers non tous les deux nuls. On peut se ramener à deux entiers premiers entre eux en considérant $a'=\dfrac{a}{a\wedge b}$ et $b'=\dfrac{b}{a\wedge b}$.

**Remarque.** Réciproquement, si $a=ka'$ et $b=kb'$, avec $a'\wedge b'=1$ et $k\in\mathbb{N}^*$, alors $a\wedge b=k$ d’après la proposition 7 de la page 645.

**Proposition 11.** Soit $a$, $b$ et $c$ trois entiers relatifs. Si $a\wedge b=a\wedge c=1$, alors $a\wedge(bc)=1$.
*(Démonstration page 661)*

*Principe de démonstration.* Multiplier les identités de Bézout correspondant aux couples $(a,b)$ et $(a,c)$.

**Corollaire 12.** Un produit est premier avec un entier $a$ si, et seulement si, chacun de ses facteurs est premier avec $a$.
*(Démonstration page 661)*

*Principe de démonstration.* Récurrence sur le nombre de facteurs.

**Corollaire 13.** Si $a$ et $b$ sont deux entiers relatifs premiers entre eux, alors on a :
$$\forall(m,n)\in\mathbb{N}^2\quad a^m\wedge b^n=1.$$

## L2 p. 9
### 7 Extension à un nombre fini d’entiers

**Définition 5.** Soit $k\in\mathbb{N}^*$ et $(a_1,\dots,a_k)\in\mathbb{Z}^k\setminus\{(0,0,\dots,0)\}$. Le **PGCD** de $a_1,\dots,a_k$ est le plus grand diviseur positif commun à tous les $a_i$.

**Remarques**
- L’existence est justifiée par le fait que l’ensemble des diviseurs positifs communs à tous les $a_i$ est non vide (puisqu’il contient $1$), et majoré, par exemple par $\max(|a_1|,\dots,|a_k|)$.
- Lorsque $k=1$, le PGCD est évidemment $d=|a_1|$.
- Il est clair que si l’un des $a_i$ est nul, on peut le supprimer de la famille sans changer le PGCD, puisque tout entier est un diviseur de $0$. On pourra donc dans la suite se limiter au cas où tous les $a_i$ sont non nuls.

**Proposition 14.** Soit $(a_1,\dots,a_k)\in\mathbb{Z}^k\setminus\{(0,\dots,0)\}$ et $d$ leur PGCD. On a :
$$\mathcal{D}(d)=\bigcap_{i=1}^{k}\mathcal{D}(a_i).$$
*(Démonstration page 661)*

*Principe de démonstration.* Récurrence sur $k$ après s’être ramené à des entiers tous non nuls. On montre que le PGCD de $(a_1,a_2,\dots,a_{k+1})$ est $d'\wedge a_{k+1}$, où $d'$ est le PGCD de $(a_1,\dots,a_k)$.

**Notation.** Soit $(a_1,\dots,a_k)\in\mathbb{Z}^k\setminus\{(0,\dots,0)\}$.
On note $a_1\wedge\cdots\wedge a_k$ ou $\displaystyle\bigwedge_{i=1}^{k}a_i$ leur PGCD.
La démonstration précédente montre que lorsque $a_1,\dots,a_{k+1}$ sont tous non nuls, alors :
$$a_1\wedge a_1\wedge\cdots\wedge a_{k+1}=(a_1\wedge\cdots\wedge a_k)\wedge a_{k+1},$$
ce qui permet de calculer le PGCD par récurrence.

**Proposition 15.** Soit $(a_1,\dots,a_k)\in\mathbb{Z}^k\setminus\{(0,\dots,0)\}$ et $d$ leur PGCD.
On a l’**identité de Bézout** :
$$\exists(u_1,\dots,u_k)\in\mathbb{Z}^k\quad d=a_1u_1+\cdots+a_ku_k.$$
*(Démonstration page 661)*

*Principe de démonstration.* Par récurrence en utilisant la relation :
$$(a_1\wedge\cdots\wedge a_k)\wedge a_{k+1}=a_1\wedge\cdots\wedge a_{k+1}.$$

## L2 p. 10
**Définition 6.** Les entiers $a_1,\dots,a_k$ sont **premiers entre eux dans leur ensemble** s’ils n’ont pas de diviseurs communs autres que $1$ ou $-1$, c’est-à-dire si leur PGCD est égal à $1$.

**Attention.** Soit $k\geqslant2$ et $(a_1,\dots,a_k)\in\mathbb{Z}^k$. Ne pas confondre la propriété « les entiers $a_1,\dots,a_k$ sont premiers entre eux dans leur ensemble » avec le fait que les entiers $a_i$ soient **premiers entre eux deux à deux**, c’est-à-dire que $\forall(i,j)\in[\![1,k]\!]^2\quad i\neq j\implies a_i\wedge a_j=1$.
Il est clair que si les $a_i$ sont premiers entre eux deux à deux, alors ils sont premiers entre eux dans leur ensemble, mais la réciproque est fausse.

**Ex. 5.** En prenant $a=6$, $b=10$ et $c=15$, on a $a\wedge b\wedge c=1$ tandis que $a\wedge b=2$, $a\wedge c=3$ et $b\wedge c=5$.

**Proposition 16 (Identité de Bézout).** Les entiers $a_1,\dots,a_k$ sont premiers entre eux dans leur ensemble si, et seulement s’il existe une famille $(u_i)_{1\leqslant i\leqslant k}$ d’entiers relatifs telle que :
$$\sum_{i=1}^{k}u_ia_i=1.$$

*Démonstration.* L’implication directe est une conséquence de la proposition 15 de la page précédente. La réciproque est évidente. $\square$

### 8 PPCM

**Définition 7.** Le **PPCM** de deux entiers naturels non nuls $a$ et $b$, noté $a\vee b$, est le plus petit des multiples strictement positifs communs à $a$ et $b$.

*Démonstration.* L’ensemble des multiples strictement positifs communs à $a$ et $b$ est une partie de $\mathbb{N}$, non vide car elle contient $ab$, ce qui justifie l’existence de son plus petit élément. $\square$

**Remarques.** Soit $a$ et $b$ des entiers naturels non nuls.
- On a vu que le PGCD de $a$ et $b$ est le plus grand des diviseurs positifs communs à $a$ et $b$, aussi bien pour l’ordre naturel de $\mathbb{N}^*$ que pour la divisibilité.
- Le PPCM est le plus petit des multiples strictement positifs communs à $a$ et $b$. Mais est-il aussi le plus petit pour l’ordre de divisibilité, c’est-à-dire a-t-on :
  $$\forall n\in\mathbb{N}\quad (a\mid n \text{ et } b\mid n)\iff a\vee b\mid n \ ?$$
  Le théorème suivant répond (positivement) à la question.

## L2 p. 12
### 9 Lemme de Gauss

**Théorème 18 (Lemme de Gauss).** Soit $a$, $b$ et $c$ trois entiers relatifs.
Si $a$ divise $bc$ et si $a$ est premier avec $b$, alors $a$ divise $c$.
*(Démonstration page 662)*

*Principe de démonstration.* Écrire $c=acu+bcv$ à l’aide d’une relation de Bézout.

**Proposition 19.** Soit $r$ un nombre rationnel.
1. Il existe un couple $(a,b)\in\mathbb{Z}\times\mathbb{N}^*$ tel que $r=a/b$, avec $a$ et $b$ premiers entre eux. La fraction $a/b$ est alors appelée **forme irréductible** de $r$.
2. Si $(a',b')\in\mathbb{Z}\times\mathbb{Z}^*$ est un autre couple tel que $r=a'/b'$, alors $a\mid a'$ et $b\mid b'$.
3. En particulier, $r$ admet une unique forme irréductible.

*(Démonstration page 662)*

*Principe de démonstration.* Pour obtenir une forme irréductible de $r$, il suffit de diviser son numérateur et son dénominateur par leur PGCD.
L’unicité est une conséquence du lemme de Gauss.

**Proposition 20.** Soit $a$ et $b$ deux entiers naturels non nuls.
1. Si $a$ et $b$ sont premiers entre eux, alors $a\vee b=ab$ et en particulier :
   $$\forall n\in\mathbb{Z}\quad (a\mid n \text{ et } b\mid n)\implies ab\mid n.$$
2. *(Exo 17.3)* Plus généralement, on a $(a\vee b)(a\wedge b)=ab$.

*(Démonstration page 662)*

## III Nombres premiers
### 1 Définition

**Définition 8.** On appelle **nombre premier** tout entier naturel différent de $1$ n’admettant pour diviseurs positifs que $1$ et lui-même.

**Ex. 7.** Les entiers $2$, $3$, $5$, $7$, $11$, …, $65\,537$, …, $314\,159$, …, $2\,718\,281$, … sont premiers.

**Notation.** L’ensemble des nombres premiers est noté $\mathcal{P}$.

## L2 p. 16
**Proposition 28.** Étant donné deux entiers naturels non nuls $a$ et $b$, on a :
1. $b\mid a\iff\forall p\in\mathcal{P}\quad v_p(b)\leqslant v_p(a)$,
2. $\forall p\in\mathcal{P}\quad v_p(a\wedge b)=\min(v_p(a),v_p(b))$ et $v_p(a\vee b)=\max(v_p(a),v_p(b))$.

*(Démonstration page 663)*

Ainsi, si :
$$a=p_1^{\alpha_1}\cdots p_k^{\alpha_k}\quad\text{et}\quad b=p_1^{\beta_1}\cdots p_k^{\beta_k},$$
où $p_1,\dots,p_k$ sont des nombres premiers distincts, alors on a :
1. $a\mid b\iff\forall i\in[\![1,k]\!]\quad\alpha_i\leqslant\beta_i$ ;
2. $\displaystyle a\wedge b=\prod_{i=1}^{k}p_i^{\min(\alpha_i,\beta_i)}$ et $\displaystyle a\vee b=\prod_{i=1}^{k}p_i^{\max(\alpha_i,\beta_i)}$.

**Ex. 13.** Étant donné $n\in\mathbb{N}^*$ dont la décomposition en facteurs premiers est :
$$n=p_1^{\alpha_1}\cdots p_k^{\alpha_k},$$
les diviseurs $d$ de $a$ s’écrivent :
$$d=p_1^{\delta_1}\cdots p_k^{\delta_k}\quad\text{avec}\quad\forall i\in[\![1,k]\!]\quad0\leqslant\delta_i\leqslant\alpha_i.$$
Un diviseur $d$ est donc déterminé par le $k$-uplet $(\delta_1,\dots,\delta_k)$ appartenant à :
$$E=[\![0,\alpha_1]\!]\times\cdots\times[\![0,\alpha_k]\!]$$
et donc, le nombre de diviseurs positifs de $n$ est le cardinal de $E$, c’est-à-dire $\displaystyle\prod_{i=1}^{k}(1+\alpha_i)$.

**Ex. 14.** Étant donné deux entiers naturels non nuls $a$ et $b$, on retrouve la formule :
$$(a\wedge b)(a\vee b)=ab,$$
puisque pour tout couple d’entiers $(\alpha,\beta)$, on a :
$$\max(\alpha,\beta)+\min(\alpha,\beta)=\alpha+\beta.$$

**Point méthode.** Pour déterminer le PGCD de deux entiers, nous disposons donc de deux méthodes : l’algorithme d’Euclide, et la décomposition en facteurs premiers.
On peut utiliser la deuxième, même si seul l’un des deux nombres a une décomposition simple.

**Ex. 15.** Calculons le PGCD de $a=201387$ et $b=3000$. La décomposition de $b$ en facteurs premiers est immédiate : $3000=2^3\times3\times5^3$. Le PGCD recherché est donc de la forme $2^\alpha\times3^\beta\times5^\gamma$, avec $\alpha\leqslant3$, $\beta\leqslant1$ et $\gamma\leqslant3$. Comme ni $2$ ni $5$ ne divisent $a$ mais que $3$ le divise (la somme des chiffres est un multiple de $3$), on en déduit $a\wedge b=3$.

## L2 p. 20
**Théorème 6** Pour tout $b\in\mathbb{N}$, on définit la propriété :
$H_b$ : « pour tout entier naturel $a$ (non nul si $b=0$), on a $\mathcal{D}(a)\cap\mathcal{D}(b)=\mathcal{D}(a\wedge b)$ ».
- Supposons $b=0$.
  Soit $a\in\mathbb{N}^*$ ; alors $d=a\wedge b=a$, donc $\mathcal{D}(a)\cap\mathcal{D}(b)=\mathcal{D}(a)=\mathcal{D}(d)$ ce qui prouve $H_0$.
- Soit $b\in\mathbb{N}^*$ ; supposons $H_r$, pour tout $r\in\mathbb{N}$ tel que $r<b$. Soit $a\in\mathbb{N}$. En considérant le quotient $q$ et le reste $r$ de la division euclidienne de $a$ par $b$ (supposé non nul), on a $a=bq+r$ et $0\leqslant r<b$.
  L’hypothèse $H_r$ nous dit que $\mathcal{D}(b)\cap\mathcal{D}(r)=\mathcal{D}(b\wedge r)$ et le lemme 5 de la page 644 assure alors que :
  $$\mathcal{D}(a)\cap\mathcal{D}(b)=\mathcal{D}(b)\cap\mathcal{D}(r)=\mathcal{D}(b\wedge r)=\mathcal{D}(a\wedge b).$$
  D’où la propriété $H_b$.

Enfin, deux entiers naturels $d$ et $d'$ vérifiant $(*)$ sont égaux. En effet, puisque $d\mid d$, on a $d\mid a$ et $d\mid b$ et par suite $d\mid d'$. Par symétrie, on a aussi $d'\mid d$, ce qui prouve que $d$ et $d'$ sont associés puis égaux puisqu’ils sont positifs.

**Proposition 7**
- Comme $k$ divise $ka$ et $kb$, il divise leur PGCD. On peut donc trouver un entier $d$ tel que $(ka)\wedge(kb)=kd$.
- Comme $kd$ divise $ka$ et $kb$, la proposition 2 de la page 643 implique que $d$ est un diviseur commun à $a$ et $b$ (on a $k$ non nul par hypothèse).
- Montrons que $d$ vérifie l’implication du point méthode de la page 645. Soit $n$ un diviseur commun à $a$ et $b$. Alors $kn$ divise $ka$ et $kb$, donc leur PGCD, qui vaut $kd$ d’après le premier point. De la même façon que précédemment, on en déduit que $n$ divise $d$.
- Ainsi, $d$ est le PGCD de $a$ et $b$, ce qui donne la relation souhaitée.

**Théorème 8** Démontrons, par récurrence sur $b\in\mathbb{N}$, la propriété $H_b$ : « pour tout $a\in\mathbb{N}$, il existe $(u,v)\in\mathbb{Z}^2$ tel que $au+bv=a\wedge b$. »
- $H_0$ est vraie car, pour tout $a\in\mathbb{N}$, on a $a\times1+0\times0=a=a\wedge0$.
- Soit $b\in\mathbb{N}^*$. Supposons la propriété vraie jusqu’au rang $b-1$. Soit $a\in\mathbb{N}$ ; notons $d=a\wedge b$. On effectue la division euclidienne de $a$ par $b$ :
  $$a=bq+r\quad\text{avec}\quad0\leqslant r<b.$$
  D’après le lemme 5 de la page 644, on a donc $d=b\wedge r$ et la propriété $H_r$ montre qu’il existe $(u',v')\in\mathbb{Z}^2$ tel que :
  $$bu'+rv'=d.$$
  On a donc :
  $$bu'+(a-bq)v'=d,$$
  ce qui donne $au+bv=d$ avec $u=v'$ et $v=u'-qv'$. D’où $H_b$.

**Théorème 9**
- Si $a$ et $b$ sont premiers entre eux, alors $a\wedge b=1$ et, d’après le théorème 8 de la page 646, il existe $(u,v)\in\mathbb{Z}^2$ tel que $au+bv=a\wedge b=1$.
- S’il existe deux entiers relatifs $u$ et $v$ tels que $au+bv=1$, alors tout diviseur commun à $a$ et $b$ divise $au+bv$ donc est égal à $1$ ou à $-1$. On en déduit que $a$ et $b$ sont premiers entre eux.

**Proposition 10**
- Dans le cas où $(a,b)=(0,0)$, on choisit $a'=b'=1$ et l’on a directement $a'\wedge b'=1\wedge1=1$.
- Sinon, comme $d$ divise $a$ et $b$, il est clair qu’il existe $a'$ et $b'$ tels que $a=da'$ et $b=db'$. Puisque $d$ est le PGCD de $a$ et $b$, il existe $u$ et $v$ entiers tels que $d=au+bv$. Comme $a$ ou $b$ est non nul, on a $d\neq0$ donc $1=a'u+b'v$, puis $a'\wedge b'=1$.

## L2 p. 21
**Proposition 11** Supposons $a\wedge b=1$ et $a\wedge c=1$.
D’après l’identité de Bézout, il existe $(u,v,u',v')\in\mathbb{Z}^4$ tel que :
$$au+bv=1\quad\text{et}\quad au'+cv'=1.$$
En multipliant membre à membre ces deux égalités, on obtient alors immédiatement une relation du type $aU+bcV=1$, avec $U$ et $V$ entiers, ce qui prouve que $a$ et $bc$ sont premiers entre eux.

**Corollaire 12** Si un entier $a$ est premier avec un produit $c=b_1\cdots b_k$, il est premier avec tous les $b_i$ puisque ce sont des diviseurs de $c$. Pour la réciproque, démontrons par récurrence sur $k$ la propriété $H_k$ : « Si $b_1,\dots,b_k$ sont des entiers premiers avec $a$, alors $b_1\cdots b_k$ est premier avec $a$. »
- La propriété $H_1$ est évidente.
- Soit $k\in\mathbb{N}^*$ ; supposons $H_k$. Soit $b_1,\dots,b_{k+1}$ premiers avec $a$. L’hypothèse $H_k$, nous dit que $b_1\cdots b_k$ est premier avec $a$. Comme $b_{k+1}$ est aussi premier avec $a$, le produit $(b_1\cdots b_k)b_{k+1}$ est premier avec $a$ d’après la proposition précédente. D’où $H_{k+1}$.

**Proposition 14** Conformément à la remarque précédente, on peut supposer tous les $a_i$ non nuls.
Raisonnons par récurrence sur $k$.
- Pour $k=1$, le résultat est trivial.
- Soit $k\in\mathbb{N}^*$. Supposons le résultat vrai pour n’importe quel $k$-uplet d’entiers non nuls. Considérons $k+1$ entiers non nuls $a_1,\dots,a_{k+1}$.
  Notons $d'$ le PGCD de $(a_1,\dots,a_k)$. L’hypothèse de récurrence donne donc :
  $$\mathcal{D}(d')=\mathcal{D}(a_1)\cap\cdots\cap\mathcal{D}(a_k).$$
  Alors $\mathcal{D}(d'\wedge a_{k+1})=\mathcal{D}(d')\cap\mathcal{D}(a_{k+1})$ d’après le théorème 6 de la page 644. On en déduit :
  $$\mathcal{D}(d'\wedge a_{k+1})=\mathcal{D}(a_1)\cap\cdots\cap\mathcal{D}(a_{k+1}),$$
  et comme $d'\wedge a_{k+1}$ est un entier strictement positif, c’est le plus grand élément de l’ensemble :
  $$\mathcal{D}(a_1)\cap\cdots\cap\mathcal{D}(a_{k+1}).$$
  On en déduit que le PGCD de $(a_1,\dots,a_{k+1})$ est $d=d'\wedge a_{k+1}$ et donc que :
  $$\mathcal{D}(d)=\bigcap_{i=1}^{k+1}\mathcal{D}(a_i),$$
  ce qui montre le résultat pour $k+1$.

**Proposition 15** Comme précédemment, on peut supposer les $a_i$ tous non nuls.
- Le résultat est immédiat si $k=1$ puisqu’alors $d=|a_1|$ et qu’il suffit donc de prendre $u_1=\pm1$.
- Soit $k\in\mathbb{N}^*$. Supposons le résultat vrai pour tout $k$-uplet d’entiers non nuls. Considérons $k+1$ entiers non nuls $a_1,a_1,\dots,a_{k+1}$. Notons $d'$ le PGCD de $(a_1,\dots,a_k)$. L’hypothèse de récurrence donne l’existence d’entiers $u'_1,\dots,u'_k$ tels que $d'=a_1u'_1+\cdots+a_ku'_k$.
  D’autre part, en notant :
  $$d=a_1\wedge\cdots\wedge a_{k+1}=(a_1\wedge\cdots\wedge a_k)\wedge a_{k+1}=d'\wedge a_{k+1},$$
  l’identité de Bézout (cf. théorème 9 de la page 648) nous fournit $(u_{k+1},v_{k+1})\in\mathbb{Z}^2$ tels que $d'v_{k+1}+a_{k+1}u_{k+1}=d$. On obtient alors :
  $$d=a_1u_1+\cdots+a_{k+1}u_{k+1}\quad\text{avec}\quad\forall i\in[\![1,k]\!]\quad u_i=u'_iv_{k+1}.$$

## L2 p. 22
**Théorème 17**
- Puisque $m$ est un multiple de $a$ et $b$, on a l’implication :
  $$\forall n\in\mathbb{N}\quad m\mid n\implies(a\mid n \text{ et } b\mid n).$$
- Soit $n\in\mathbb{N}$ tel que $a\mid n$ et $b\mid n$. En effectuant la division euclidienne de $n$ par $m$, on a l’égalité :
  $$n=qm+r\quad\text{avec}\quad0\leqslant r<m.$$
  Alors $r=n-qm$ est un multiple commun à $a$ et $b$ positif ou nul et strictement inférieur à $m$. Par définition de $m$, on en déduit $r=0$ et donc $n=qm$ est un multiple de $m$.

S’il existe deux entiers naturels $m$ et $m'$ vérifiant $(*)$, alors, comme dans le cas du PGCD, on a $m\mid m'$ et $m'\mid m$ puis $m=m'$.

**Théorème 18** Supposons $a\mid bc$ et $a\wedge b=1$. D’après l’identité de Bézout, il existe deux entiers relatifs $u$ et $v$ tels que $au+bv=1$, ce qui implique $acu+bcv=c$.
Comme $a\mid bc$, on a $a\mid bcv$ et donc :
$$a\mid acu+bcv=c.$$

**Proposition 19** Soit $a_0\in\mathbb{Z}$ et $b_0\in\mathbb{N}^*$ tels que $r=a_0/b_0$.
1. En notant $d$ le PGCD de $a_0$ et $b_0$, il existe deux entiers $a$ et $b$ tels que $a_0=da$ et $b_0=db$. On a directement l’égalité :
   $$r=\frac{a_0}{b_0}=\frac{da}{db}=\frac{a}{b},$$
   et $b$ est strictement positif (car $b_0$ et $d$ le sont). D’autre part, d’après la proposition 10 de la page 648, $a$ et $b$ sont premiers entre eux.
2. Si $r=a'/b'$, alors $ba'=ab'$. Donc $b$ divise $ab'$ ; comme il est premier avec $a$, il divise $b'$. Soit $k\in\mathbb{Z}$ tel que $b'=kb$. En divisant par $b\neq0$ l’égalité $ba'=akb$, on obtient $a'=ka$, donc $a$ divise $a'$.
3. Si $a'/b'$ est une autre forme irréductible de $r$, alors $b$ divise $b'$ et $b'$ divise $b$ d’après ce qui précède, donc $b=b'$ (ce sont des entiers positifs). On en déduit alors $a=a'$.

**Proposition 20**
1. Supposons $a\wedge b=1$. Tout d’abord, $ab$ est un multiple de $a$ et $b$. Il reste à montrer que :
   $$\forall n\in\mathbb{N}\quad(a\mid n \text{ et } b\mid n)\implies ab\mid n.$$
   Soit $n$ un multiple de $a$ et $b$. Alors il existe $k\in\mathbb{N}$ tel que $n=ka$ et $b$ divise donc $ka$. Comme il est premier avec $a$, il divise $k$. En écrivant $k=k'b$, on obtient $n=k'(ab)$.
2. On a $d=a\wedge b\neq0$.
   Ainsi, on peut écrire $a=da'$ et $b=db'$ avec $a'\wedge b'=1$. On a alors :
   $$\begin{aligned}
   ab=d^2a'b'&=d^2(a'\vee b')&&\text{(d’après le point précédent)}\\
   &=d\,((da')\vee(db'))&&\text{(d’après l’exemple 6 de la page 651)}\\
   &=d\,(a\vee b).
   \end{aligned}$$

**Proposition 23** Pour tout $n\geqslant2$, on note $\mathcal{H}_n$ la propriété « $n$ est un produit de nombres premiers ».
**Initialisation** $\mathcal{H}_2$ est vérifiée car $2$ est un nombre premier.
**Hérédité** Soit $n\geqslant3$ tel que $H_k$ soit vérifiée pour tout $k\in[\![2,n-1]\!]$.
Si $n$ est un nombre premier, comme pour l’initialisation, il n’y a rien à faire.
Sinon, il existe $(a,b)\in[\![2,n-1]\!]^2$ tel que $n=ab$. Par hypothèse de récurrence forte, $a$ et $b$ sont des produits de nombres premiers donc $n$ l’est aussi.

## L4 p. 3
- Soit $d$ un diviseur de $b$ et de $r$. Alors $d$ divise aussi $bq + r = a$. $\square$

**Algorithme d'Euclide.**
On souhaite calculer le pgcd de $a, b \in \mathbb{N}^*$. On peut supposer $a \ge b$. On calcule des divisions euclidiennes successives. Le pgcd sera le dernier reste non nul.
- division de $a$ par $b$, $a = bq_1 + r_1$. Par le lemme 1, $\mathrm{pgcd}(a,b) = \mathrm{pgcd}(b,r_1)$ et si $r_1 = 0$ alors $\mathrm{pgcd}(a,b) = b$ sinon on continue :
- $b = r_1 q_2 + r_2$, $\mathrm{pgcd}(a,b) = \mathrm{pgcd}(b,r_1) = \mathrm{pgcd}(r_1,r_2)$,
- $r_1 = r_2 q_3 + r_3$, $\mathrm{pgcd}(a,b) = \mathrm{pgcd}(r_2,r_3)$,
- ...
- $r_{k-2} = r_{k-1} q_k + r_k$, $\mathrm{pgcd}(a,b) = \mathrm{pgcd}(r_{k-1},r_k)$,
- $r_{k-1} = r_k q_k + 0$. $\mathrm{pgcd}(a,b) = \mathrm{pgcd}(r_k,0) = r_k$.

Comme à chaque étape le reste est plus petit que le quotient on sait que $0 \le r_{i+1} < r_i$. Ainsi l'algorithme se termine car nous sommes sûrs d'obtenir un reste nul, les restes formant une suite décroissante d'entiers positifs ou nuls : $b > r_1 > r_2 > \cdots \ge 0$.

Exemple 4.
Calculons le pgcd de $a = 600$ et $b = 124$.
$$\begin{aligned} 600 &= 124 \times 4 + 104 \\ 124 &= 104 \times 1 + 20 \\ 104 &= 20 \times 5 + \mathbf{4} \\ 20 &= 4 \times 5 + 0 \end{aligned}$$
[FIGURE p.3 : flèches obliques sur les divisions de l'Exemple 4, montrant que le diviseur et le reste d'une ligne deviennent le dividende et le diviseur de la ligne suivante ; dernier reste non nul 4 en rouge]

Ainsi $\mathrm{pgcd}(600,124) = 4$.
Voici un exemple plus compliqué :

Exemple 5.
Calculons $\mathrm{pgcd}(9945,3003)$.
$$\begin{aligned} 9945 &= 3003 \times 3 + 936 \\ 3003 &= 936 \times 3 + 195 \\ 936 &= 195 \times 4 + 156 \\ 195 &= 156 \times 1 + \mathbf{39} \\ 156 &= 39 \times 4 + 0 \end{aligned}$$
Ainsi $\mathrm{pgcd}(9945,3003) = 39$.

1.4. Nombres premiers entre eux

Définition 3.
Deux entiers $a, b$ sont **premiers entre eux** si $\mathrm{pgcd}(a,b) = 1$.

Exemple 6.
Pour tout $a \in \mathbb{Z}$, $a$ et $a+1$ sont premiers entre eux. En effet soit $d$ un diviseur commun à $a$ et à $a+1$. Alors $d$ divise aussi $a+1-a$. Donc $d$ divise 1 mais alors $d = -1$ ou $d = +1$. Le plus grand diviseur de $a$ et $a+1$ est donc 1. Et donc $\mathrm{pgcd}(a,a+1) = 1$.

Si deux entiers ne sont pas premiers entre eux, on peut s'y ramener en divisant par leur pgcd :

Exemple 7.
Pour deux entiers quelconques $a, b \in \mathbb{Z}$, notons $d = \mathrm{pgcd}(a,b)$. La décomposition suivante est souvent utile :
$$\boxed{\begin{cases} a = a'd \\ b = b'd \end{cases} \quad \text{avec} \quad a', b' \in \mathbb{Z} \text{ et } \mathrm{pgcd}(a',b') = 1}$$

Mini-exercices.
1. Écrire la division euclidienne de 111 111 par $20xx$, où $20xx$ est l'année en cours.
2. Montrer qu'un diviseur positif de 10 008 et de 10 014 appartient nécessairement à $\{1,2,3,6\}$.

## L4 p. 4
3. Calculer $\mathrm{pgcd}(560,133)$, $\mathrm{pgcd}(12\,121,789)$, $\mathrm{pgcd}(99\,999,1110)$.
4. Trouver tous les entiers $1 \le a \le 50$ tels que $a$ et 50 soient premiers entre eux. Même question avec 52.

2. Théorème de Bézout

2.1. Théorème de Bézout

Théorème 2 (Théorème de Bézout).
Soient $a, b$ des entiers. Il existe des entiers $u, v \in \mathbb{Z}$ tels que
$$\boxed{au + bv = \mathrm{pgcd}(a,b)}$$

La preuve découle de l'algorithme d'Euclide. Les entiers $u, v$ ne sont pas uniques. Les entiers $u, v$ sont des **coefficients de Bézout**. Ils s'obtiennent en « remontant » l'algorithme d'Euclide.

Exemple 8.
Calculons les coefficients de Bézout pour $a = 600$ et $b = 124$. Nous reprenons les calculs effectués pour trouver $\mathrm{pgcd}(600,124) = 4$. La partie gauche est l'algorithme d'Euclide. La partie droite s'obtient de *bas en haut*. On exprime le pgcd à l'aide de la dernière ligne où le reste est non nul. Puis on remplace le reste de la ligne précédente, et ainsi de suite jusqu'à arriver à la première ligne.

Partie gauche :
$$\begin{aligned} 600 &= 124 \times 4 + 104 \\ 124 &= 104 \times 1 + 20 \\ 104 &= 20 \times 5 + \mathbf{4} \\ 20 &= 4 \times 5 + 0 \end{aligned}$$
Partie droite (en face des trois premières lignes) :
$$4 = \begin{cases} 600 \times 6 + 124 \times (-29) \\ 124 \times (-5) + (600 - 124 \times 4) \times 6 \end{cases}$$
$$4 = \begin{cases} 124 \times (-5) + 104 \times 6 \\ 104 - (124 - 104 \times 1) \times 5 \end{cases}$$
$$4 = \; 104 - 20 \times 5$$
[FIGURE p.4 : flèche en U rouge entre les deux parties de l'Exemple 8 : on descend l'algorithme d'Euclide puis on remonte pour obtenir les coefficients]

Ainsi pour $u = 6$ et $v = -29$ alors $600 \times 6 + 124 \times (-29) = 4$.

Remarque.
- Soignez vos calculs et leur présentation. C'est un algorithme : vous devez aboutir au bon résultat ! Dans la partie droite, il faut à chaque ligne bien la reformater. Par exemple $104 - (124 - 104 \times 1) \times 5$ se réécrit en $124 \times (-5) + 104 \times 6$ afin de pouvoir remplacer ensuite 104.
- N'oubliez pas de vérifier vos calculs ! C'est rapide et vous serez certains que vos calculs sont exacts. Ici on vérifie à la fin que $600 \times 6 + 124 \times (-29) = 4$.

Exemple 9.
Calculons les coefficients de Bézout correspondant à $\mathrm{pgcd}(9945,3003) = 39$.
$$\begin{aligned} 9945 &= 3003 \times 3 + 936 & 39 &= 9945 \times (-16) + 3003 \times 53 \\ 3003 &= 936 \times 3 + 195 & 39 &= \cdots \\ 936 &= 195 \times 4 + 156 & 39 &= \cdots \\ 195 &= 156 \times 1 + \mathbf{39} & 39 &= 195 - 156 \times 1 \\ 156 &= 39 \times 4 + 0 & & \end{aligned}$$
[FIGURE p.4 : flèche en U rouge entre les deux colonnes de l'Exemple 9 (descente puis remontée)]

À vous de finir les calculs. On obtient $9945 \times (-16) + 3003 \times 53 = 39$.

2.2. Corollaires du théorème de Bézout

Corollaire 1.
Si $d|a$ et $d|b$ alors $d \,|\, \mathrm{pgcd}(a,b)$.

Exemple : $4|16$ et $4|24$ donc 4 doit diviser $\mathrm{pgcd}(16,24)$ qui effectivement vaut 8.

## L4 p. 5
Démonstration. Comme $d|au$ et $d|bv$ donc $d|au+bv$. Par le théorème de Bézout $d|\mathrm{pgcd}(a,b)$. $\square$

Corollaire 2.
Soient $a, b$ deux entiers. $a$ et $b$ sont premiers entre eux **si et seulement si** il existe $u, v \in \mathbb{Z}$ tels que
$$\boxed{au + bv = 1}$$

Démonstration. Le sens $\Rightarrow$ est une conséquence du théorème de Bézout.
Pour le sens $\Leftarrow$ on suppose qu'il existe $u, v$ tels que $au + bv = 1$. Comme $\mathrm{pgcd}(a,b)|a$ alors $\mathrm{pgcd}(a,b)|au$. De même $\mathrm{pgcd}(a,b)|bv$. Donc $\mathrm{pgcd}(a,b)|au+bv = 1$. Donc $\mathrm{pgcd}(a,b) = 1$. $\square$

Remarque.
Si on trouve deux entiers $u', v'$ tels que $au' + bv' = d$, cela n'implique **pas** que $d = \mathrm{pgcd}(a,b)$. On sait seulement alors que $\mathrm{pgcd}(a,b)|d$. Par exemple $a = 12$, $b = 8$ ; $12 \times 1 + 8 \times 3 = 36$ et $\mathrm{pgcd}(a,b) = 4$.

Corollaire 3 (Lemme de Gauss).
Soient $a, b, c \in \mathbb{Z}$.
$$\boxed{\text{Si } a|bc \text{ et } \mathrm{pgcd}(a,b) = 1 \text{ alors } a|c}$$

Exemple : si $4|7 \times c$, et comme 4 et 7 sont premiers entre eux, alors $4|c$.

Démonstration. Comme $\mathrm{pgcd}(a,b) = 1$ alors il existe $u, v \in \mathbb{Z}$ tels que $au + bv = 1$. On multiplie cette égalité par $c$ pour obtenir $acu + bcv = c$. Mais $a|acu$ et par hypothèse $a|bcv$ donc $a$ divise $acu + bcv = c$. $\square$

2.3. Équations $ax + by = c$

Proposition 1.
Considérons l'équation
$$ax + by = c \qquad (E)$$
où $a, b, c \in \mathbb{Z}$.
1. L'équation $(E)$ possède des solutions $(x,y) \in \mathbb{Z}^2$ si et seulement si $\mathrm{pgcd}(a,b)|c$.
2. Si $\mathrm{pgcd}(a,b)|c$ alors il existe même une infinité de solutions entières et elles sont exactement les $(x,y) = (x_0 + \alpha k, y_0 + \beta k)$ avec $x_0, y_0, \alpha, \beta \in \mathbb{Z}$ fixés et $k$ parcourant $\mathbb{Z}$.

Le premier point est une conséquence du théorème de Bézout. Nous allons voir sur un exemple comment prouver le second point et calculer explicitement les solutions. Il est bon de refaire toutes les étapes de la démonstration à chaque fois.

Exemple 10.
Trouver les solutions entières de
$$161x + 368y = 115 \qquad (E)$$
- **Première étape. Y a-t-il des solutions ? L'algorithme d'Euclide.** On effectue l'algorithme d'Euclide pour calculer le pgcd de $a = 161$ et $b = 368$.
$$\begin{aligned} 368 &= 161 \times 2 + 46 \\ 161 &= 46 \times 3 + \mathbf{23} \\ 46 &= 23 \times 2 + 0 \end{aligned}$$
Donc $\mathrm{pgcd}(368,161) = 23$. Comme $115 = 5 \times 23$ alors $\mathrm{pgcd}(368,161)|115$. Par le théorème de Bézout, l'équation $(E)$ admet des solutions entières.
- **Deuxième étape. Trouver une solution particulière : la remontée de l'algorithme d'Euclide.** On effectue la remontée de l'algorithme d'Euclide pour calculer les coefficients de Bézout.
En face des divisions ci-dessus :
$$23 = \begin{cases} 161 \times 7 + 368 \times (-3) \\ 161 + (368 - 2 \times 161) \times (-3) \end{cases}$$
$$23 = 161 - 3 \times 46$$

## L4 p. 6
On trouve donc $161 \times 7 + 368 \times (-3) = 23$. Comme $115 = 5 \times 23$ en multipliant par 5 on obtient :
$$161 \times 35 + 368 \times (-15) = 115$$
Ainsi $(x_0,y_0) = (35,-15)$ est une **solution particulière** de $(E)$.
- **Troisième étape. Recherche de toutes les solutions.** Soit $(x,y) \in \mathbb{Z}^2$ une solution de $(E)$. Nous savons que $(x_0,y_0)$ est aussi solution. Ainsi :
$$161x + 368y = 115 \quad \text{et} \quad 161x_0 + 368y_0 = 115$$
(on n'a aucun intérêt à remplacer $x_0$ et $y_0$ par leurs valeurs). La différence de ces deux égalités conduit à
$$\begin{aligned} & 161 \times (x - x_0) + 368 \times (y - y_0) = 0 \\ \implies\ & 23 \times 7 \times (x - x_0) + 23 \times 16 \times (y - y_0) = 0 \\ \implies\ & 7(x - x_0) = -16(y - y_0) \qquad (*) \end{aligned}$$
Nous avons simplifié par 23 qui est le pgcd de 161 et 368. (Attention, n'oubliez surtout pas cette simplification, sinon la suite du raisonnement serait fausse.)
Ainsi $7|16(y - y_0)$, or $\mathrm{pgcd}(7,16) = 1$ donc par le lemme de Gauss $7|y - y_0$. Il existe donc $k \in \mathbb{Z}$ tel que $y - y_0 = 7 \times k$. Repartant de l'équation $(*)$ : $7(x - x_0) = -16(y - y_0)$. On obtient maintenant $7(x - x_0) = -16 \times 7 \times k$. D'où $x - x_0 = -16k$. (C'est le même $k$ pour $x$ et pour $y$.) Nous avons donc $(x,y) = (x_0 - 16k, y_0 + 7k)$. Il n'est pas dur de voir que tout couple de cette forme est solution de l'équation $(E)$. Il reste donc juste à substituer $(x_0,y_0)$ par sa valeur et nous obtenons :
$$\boxed{\text{Les solutions entières de } 161x + 368y = 115 \text{ sont les } (x,y) = (35 - 16k, -15 + 7k),\ k \text{ parcourant } \mathbb{Z}.}$$

Pour se rassurer, prenez une valeur de $k$ au hasard et vérifiez que vous obtenez bien une solution de l'équation.

2.4. ppcm

Définition 4.
Le $\mathrm{ppcm}(a,b)$ (**plus petit multiple commun**) est le plus petit entier $\ge 0$ divisible par $a$ et par $b$.

Par exemple $\mathrm{ppcm}(12,9) = 36$.
Le pgcd et le ppcm sont liés par la formule suivante :

Proposition 2.
Si $a, b$ sont des entiers (non tous les deux nuls) alors
$$\boxed{\mathrm{pgcd}(a,b) \times \mathrm{ppcm}(a,b) = |ab|}$$

Démonstration. Posons $d = \mathrm{pgcd}(a,b)$ et $m = \frac{|ab|}{\mathrm{pgcd}(a,b)}$. Pour simplifier on suppose $a > 0$ et $b > 0$. On écrit $a = da'$ et $b = db'$. Alors $ab = d^2 a'b'$ et donc $m = da'b'$. Ainsi $m = ab' = a'b$ est un multiple de $a$ et de $b$.
Il reste à montrer que c'est le plus petit multiple. Si $n$ est un autre multiple de $a$ et de $b$ alors $n = ka = \ell b$ donc $kda' = \ell db'$ et $ka' = \ell b'$. Or $\mathrm{pgcd}(a',b') = 1$ et $a'|\ell b'$ donc $a'|\ell$. Donc $a'b|\ell b$ et ainsi $m = a'b|\ell b = n$. $\square$

Voici un autre résultat concernant le ppcm qui se démontre en utilisant la décomposition en facteurs premiers :

Proposition 3.
Si $a|c$ et $b|c$ alors $\mathrm{ppcm}(a,b)|c$.

Il serait faux de penser que $ab|c$. Par exemple $6|36$, $9|36$ mais $6 \times 9$ ne divise pas 36. Par contre $\mathrm{ppcm}(6,9) = 18$ divise bien 36.

Mini-exercices.
1. Calculer les coefficients de Bézout correspondant à $\mathrm{pgcd}(560,133)$, $\mathrm{pgcd}(12\,121,789)$.
2. Montrer à l'aide d'un corollaire du théorème de Bézout que $\mathrm{pgcd}(a,a+1) = 1$.
3. Résoudre les équations : $407x + 129y = 1$ ; $720x + 54y = 6$ ; $216x + 92y = 8$.
4. Trouver les couples $(a,b)$ vérifiant $\mathrm{pgcd}(a,b) = 12$ et $\mathrm{ppcm}(a,b) = 360$.
