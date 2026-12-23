# Partie IV : lignes du tableau

| R178 | $\mathcal M_n(\mathbb K)$ est stable par combinaison linéaire et par produit ; le produit n'y est pas commutatif si n ≥ 2 (exemple $E_{1,2}E_{2,2}=E_{1,2}$ et $E_{2,2}E_{1,2}=0$) | théorème | L1:p3,L2:p6,L3:p2,L4:p14-15,L5:p15 | IV.A.1 | mixte (l'exemple va en Annexe B avec le même identifiant) |
| R179 | Identification de $\mathcal M_1(\mathbb K)$ à $\mathbb K$ par la bijection $(a)\mapsto a$ | remarque | L4:p15,L5:p15 | IV.A.1 | garder L5 (bijection) |
| R180 | $(a)\mapsto a$ est un isomorphisme d'anneaux de $\mathcal M_1(\mathbb K)$ sur $\mathbb K$ | remarque | L4:p15 | IV.A.1 | garder L4 ; HP PT/PTSI (découle de la définition axiomatique des groupes, sur laquelle repose celle des anneaux) |
| R181 | $(\mathcal M_n(\mathbb K),+,\times)$ est un anneau, non commutatif si n ≥ 2 | proposition + preuve | L4:p15,L4:p28 | IV.A.1 | garder L4 ; HP PT/PTSI (découle de la définition axiomatique des groupes) |
| R182 | Puissances $A^k$ : $A^0=I_n$, $A^{k+1}=A^k\times A$ | définition | L1:p3,L2:p6,L3:p3,L4:p15,L5:p15 | IV.A.2 | mixte |
| R183 | $A^kA^\ell=A^{k+\ell}$ et $(A^k)^\ell=A^{k\ell}$ pour $k,\ell$ entiers naturels | propriété | L5:p15 | IV.A.2 | garder L5 |
| R184 | Calculer les puissances par récurrence : premières puissances, conjecture, preuve | méthode | L1:p6 | IV.A.2 | garder L1 (méthode 12.2, première piste) ; à regrouper dans une même méthode avec R185 et R186 |
| R185 | Calculer les puissances par la formule du binôme : A = D+N, D diagonale et N nilpotente qui commutent | méthode | L1:p6 | IV.A.2 | garder L1 (deuxième piste) ; ERREUR source L1:p6 : signe = manquant dans « $(D+N)^p\sum$ » |
| R186 | Calculer les puissances par une relation polynomiale vérifiée par A | méthode | L1:p6 | IV.A.2 | garder L1 (troisième piste) |
| R187 | Puissances de la matrice 3×3 de coefficients tous égaux à 1 : $A^k=3^{k-1}A$ | exemple | L1:p6 | IV.A.2 | garder L1 |
| R188 | Puissances de la matrice J d'ordre n de coefficients tous égaux à 1 : $J^k=n^{k-1}J$ | exemple | L3:p3 | IV.A.2 | garder L3 ; cas général de R187, gardé à part |
| R189 | Puissances d'une matrice triangulaire 3×3 par conjecture et récurrence | exemple | L2:p7 | IV.A.2 | garder L2 |
| R190 | Puissances par relation polynomiale $A^2=5A-4I_3$ | exemple | L1:p7 | IV.A.2 | garder L1 |
| R191 | A = CL avec C colonne et L ligne : il existe un scalaire λ tel que $A^2=\lambda A$ | exemple | L4:p17,L5:p17 | IV.A.2 | garder L4 ; ERREUR source L4:p17 et L5:p17 : « la matrice CL appartient à $\mathcal M_1(\mathbb K)$ », c'est LC |
| R192 | Matrice nilpotente : il existe k entier non nul tel que $A^k=0$ | définition | L1:p6,L2:p7,L3:p3,L4:p15,L5:p15 | IV.A.3 | garder L4 ; L1 : nilpotente d'ordre p, voir R193 |
| R193 | Indice de nilpotence : plus petit k non nul tel que $A^k=0$ ; propriétés de $A^k$ avant et après l'indice | définition | L1:p6,L3:p3,L4:p16,L5:p16 | IV.A.3 | contradiction C6 (L1 affirme que l'ordre est au moins 2) ; garder L4 et signaler L1 |
| R194 | Des matrices triangulaires à diagonale nulle sont nilpotentes « à vue » ; pour d'autres, il faut calculer les puissances | remarque | L1:p6 | IV.A.3 | garder L1 |
| R195 | Matrice $E_{1,2}$ d'ordre 2 nilpotente | exemple | L3:p3 | IV.A.3 | garder L3 |
| R196 | Matrice 2×2 nilpotente sans zéro, $A^2=0$ | exemple | L4:p16,L5:p16 | IV.A.3 | garder L4 |
| R197 | Matrice 3×3 nilpotente avec $A^3=0$ | exemple | L4:p16,L5:p16 | IV.A.3 | garder L4 |
| R198 | Matrices élémentaires de $\mathcal M_n(\mathbb K)$ : nilpotentes si i ≠ j, non nilpotentes si i = j | exemple | L4:p16,L5:p16 | IV.A.3 | garder L4 |
| R199 | Deux matrices carrées A et B commutent lorsque AB = BA | définition | L2:p7,L3:p3,L5:p15 | IV.A.4 | garder L5 |
| R200 | Formule du binôme pour deux matrices qui commutent | théorème | L1:p3,L2:p7,L3:p3,L4:p15,L5:p15 | IV.A.4 | mixte ; preuve : les sources renvoient seulement au cas réel, rien à l'Annexe A |
| R201 | Factorisation de $A^k-B^k$ pour deux matrices qui commutent | théorème | L1:p3,L3:p3,L4:p15,L5:p15 | IV.A.4 | garder L4 (L1 : même formule au rang k+1) ; preuve : renvoi au cas réel seulement |
| R202 | Vérifier que A et B commutent avant d'appliquer ces formules ; en général $(A+B)^2=A^2+AB+BA+B^2$ et $(A+B)(A-B)=A^2-AB+BA-B^2$ | mise en garde | L2:p7,L3:p3,L4:p15,L5:p15 | IV.A.4 | mixte |
| R203 | Puissances d'une matrice triangulaire 3×3 : $I_3$ + nilpotente d'ordre 3 | exemple | L1:p6 | IV.A.4 | garder L1 ; ERREUR source L1:p6 : somme jusqu'à n et « $n\geqslant2$ » au lieu de p ; la nilpotente notée D dans la source devient N |
| R204 | Puissances d'une matrice triangulaire 4×4 : I + N avec $N^4=0$ | exemple | L2:p7-8 | IV.A.4 | garder L2 |
| R205 | Puissances de $I_3+N$ avec $N^2=0$ ; technique valable pour une matrice triangulaire à diagonale constante | exemple | L3:p3 | IV.A.4 | garder L3 |
| R206 | Terme général d'une suite de matrices colonnes $U_{n+1}=AU_n$ : $U_n=A^nU_0$ | méthode | L1:p11 | IV.A.5 | garder L1 |
| R207 | Suite récurrente linéaire double $u_{n+2}=au_{n+1}+bu_n$ écrite avec une matrice 2×2 | méthode | L1:p11 | IV.A.5 | garder L1 |
| R208 | Deux suites récurrentes linéaires imbriquées écrites avec une matrice 2×2 | méthode | L1:p11 | IV.A.5 | garder L1 |
| R209 | Suite $U_{n+1}=AU_n$ avec A d'ordre 2 donnée, calcul de $U_n$ | exemple | L1:p11 | IV.A.5 | garder L1 (résultat de $A^n$ donné, récurrence non détaillée dans la source) |
| R210 | Matrice diagonale, notation $\mathrm{Diag}(\lambda_1,\dots,\lambda_n)$, ensemble $\mathcal D_n(\mathbb K)$ | définition | L1:p3,L2:p19,L3:p4,L4:p16,L5:p16 | IV.B.1 | mixte |
| R211 | Exemples de matrices diagonales 3×3 et 2×2 | exemple | L2:p19 | IV.B.1 | garder L2 |
| R212 | Matrice scalaire $\lambda I_n$ | définition | L1:p3,L3:p4,L4:p16,L5:p16 | IV.B.1 | mixte |
| R213 | Une matrice scalaire est diagonale et commute avec toute matrice carrée ; $(\lambda I_n)A=\lambda A=A(\lambda I_p)$ | remarque | L4:p16,L5:p16 | IV.B.1 | garder L4 ; coquille des sources : A déclarée puis M utilisée |
| R214 | Combinaison linéaire de matrices diagonales : $\lambda\,\mathrm{Diag}(\alpha_i)+\mathrm{Diag}(\beta_i)=\mathrm{Diag}(\lambda\alpha_i+\beta_i)$ | propriété | L3:p4 | IV.B.1 | garder L3 |
| R215 | Produit de matrices diagonales : $\mathrm{Diag}(\lambda_i)\mathrm{Diag}(\mu_i)=\mathrm{Diag}(\lambda_i\mu_i)$, elles commutent | proposition + preuve | L1:p3,L1:p5,L3:p4,L4:p17,L5:p17 | IV.B.1 | garder L4 (preuve : immédiat en écrivant le produit) |
| R216 | Produit de deux matrices diagonales 3×3 | exemple | L4:p6,L5:p6 | IV.B.1 | garder L4 |
| R217 | Puissances d'une matrice diagonale : $\mathrm{Diag}(\lambda_1,\dots,\lambda_n)^k=\mathrm{Diag}(\lambda_1^k,\dots,\lambda_n^k)$ | corollaire | L1:p3,L2:p19 | IV.B.1 | garder L1 (L2 : exemple 18, par récurrence) |
| R218 | Produit par une matrice diagonale : à droite, colonnes multipliées par $\lambda_j$ ; à gauche, lignes multipliées par $\lambda_i$ | méthode | L4:p17,L5:p17 | IV.B.1 | garder L4 |
| R219 | On retrouve l'effet du produit par une matrice de dilatation | exemple | L4:p17,L5:p17 | IV.B.1 | garder L4 |
| R220 | Matrice triangulaire supérieure, inférieure, triangulaire ; ensembles $\mathcal T_n^+(\mathbb K)$ et $\mathcal T_n^-(\mathbb K)$ | définition | L1:p3,L2:p19,L3:p4,L4:p17,L5:p17 | IV.B.2 | mixte |
| R221 | Deux matrices triangulaires inférieures et une triangulaire supérieure | exemple | L2:p19 | IV.B.2 | garder L2 |
| R222 | Une matrice est diagonale si et seulement si elle est triangulaire supérieure et inférieure | remarque | L2:p19,L3:p4,L4:p17,L5:p17 | IV.B.2 | garder L4 ($\mathcal T_n^+\cap\mathcal T_n^-=\mathcal D_n$) |
| R223 | Une matrice est triangulaire inférieure si et seulement si sa transposée est triangulaire supérieure, et réciproquement | remarque | L2:p23,L4:p17,L5:p17 | IV.B.2 | garder L4 |
| R224 | Toute combinaison linéaire de matrices triangulaires supérieures (resp. inférieures) l'est aussi ; les deux ensembles contiennent la matrice nulle | théorème + preuve | L2:p23,L3:p4-5,L4:p17,L5:p17 | IV.B.2 | garder L3 |
| R225 | Le produit de deux matrices triangulaires supérieures (resp. inférieures) l'est aussi, et $[AB]_{i,i}=a_{i,i}b_{i,i}$ | théorème + preuve | L1:p3,L1:p5,L2:p23,L3:p4-5,L4:p18,L4:p29,L5:p18,L5:p28 | IV.B.2 | mixte ; deux rédactions de la preuve : L3 et L4 (indices différents, même idée), garder L4 et la découpe de la somme de L3 en deuxième preuve |
| R226 | $\mathcal T_n^+(\mathbb K)$ et $\mathcal T_n^-(\mathbb K)$ sont des sous-anneaux de $\mathcal M_n(\mathbb K)$ | remarque | L4:p18 | IV.B.2 | garder L4 ; HP PT/PTSI (découle de la définition axiomatique des groupes) |
| R227 | Matrice symétrique, antisymétrique ; ensembles $\mathcal S_n(\mathbb K)$ et $\mathcal A_n(\mathbb K)$ | définition | L1:p3,L2:p22-23,L3:p4,L4:p18,L5:p18 | IV.C.1 | mixte |
| R228 | Les coefficients diagonaux d'une matrice antisymétrique sont nuls (chacun est égal à son opposé) | propriété | L2:p23,L3:p4,L4:p18,L5:p18 | IV.C.1 | mixte |
| R229 | $\mathcal S_n(\mathbb K)\cap\mathcal A_n(\mathbb K)=\{0\}$ | remarque | L4:p18,L5:p18 | IV.C.1 | garder L4 |
| R230 | Matrices symétriques 2×2 et 3×3 (L2) | exemple | L2:p22 | IV.C.1 | garder L2 |
| R231 | Matrices antisymétriques 2×2 et 3×3 (L2) | exemple | L2:p23 | IV.C.1 | garder L2 |
| R232 | Une matrice symétrique et une matrice antisymétrique 3×3 (L3) | exemple | L3:p4 | IV.C.1 | garder L3 |
| R233 | Pour toute matrice B, $BB^\top$ et $B^\top B$ sont symétriques | propriété + preuve | L2:p22 | IV.C.1 | garder L2 (présenté comme exemple 22 dans la source) |
| R235 | Toute matrice carrée s'écrit de manière unique comme somme d'une symétrique $\frac{M+M^\top}2$ et d'une antisymétrique $\frac{M-M^\top}2$ | propriété + preuve | L2:p23,L4:p18,L5:p18 | IV.C.2 | garder L4 (existence et unicité) ; première preuve L4 (analyse-synthèse), deuxième preuve L2 (existence seule) |
| R236 | Décomposition d'une matrice 2×2 en symétrique + antisymétrique | exemple | L2:p23 | IV.C.2 | garder L2 |
| R237 | Trace d'une matrice carrée : somme des coefficients diagonaux | définition | L2:p21,L3:p5 | IV.D.1 | mixte |
| R238 | Traces d'une matrice 2×2 et d'une matrice 3×3 | exemple | L2:p21 | IV.D.1 | garder L2 |
| R239 | Linéarité de la trace | théorème + preuve | L2:p21-22,L3:p5 | IV.D.2 | garder L3 (combinaison linéaire) ; deuxième preuve : L2 (somme puis produit par α) |
| R240 | $\mathrm{tr}(A^\top)=\mathrm{tr}(A)$ | théorème + preuve | L2:p21-22 | IV.D.2 | garder L2 |
| R241 | tr(AB) = tr(BA) | théorème + preuve | L2:p21-22,L3:p5 | IV.D.2 | garder L3 (A de taille (n,p), B de taille (p,n)) ; deux preuves : L3 (sommes doubles), L2 (cas carré, réarrangement des termes) |
| R242 | AB−BA ne peut pas être égale à $I_n$ | exemple | L3:p5 | IV.D.2 | garder L3 |

# Passages sources

## L1 p. 3
## Matrices carrées

**Définition :** Soit $A\in\mathcal{M}_n(\mathbb{K})$. On dit que
- $A$ est **scalaire**, s'il existe $\lambda\in\mathbb{K}$ tel que $A=\lambda\cdot I_n$.
- $A$ est **diagonale**, si : $\forall(i,j)\in[\![1,n]\!]^2,\quad(i\neq j)\Rightarrow a_{i,j}=0$
- $A$ est **triangulaire inférieure**, si : $\forall(i,j)\in[\![1,n]\!]^2,\quad(i<j)\Rightarrow a_{i,j}=0$
- $A$ est **triangulaire supérieure**, si : $\forall(i,j)\in[\![1,n]\!]^2,\quad(i>j)\Rightarrow a_{i,j}=0$
- $A$ est **symétrique** (resp. **antisymétrique**) si $A^T=A$ (resp. $A^T=-A$).

**Notation :** $\mathcal{S}_n(\mathbb{K})$ (respectivement $\mathcal{A}_n(\mathbb{K})$) désigne l'ensemble des matrices symétriques (respectivement antisymétriques) de $\mathcal{M}_n(\mathbb{K})$.

**Théorème 12.6. — Stabilité de $\mathcal{M}_n(\mathbb{K})$ par combinaison linéaire et produit.** Toute combinaison linéaire ou tout produit de matrices carrées d'ordre $n$ est une matrice carrée d'ordre $n$. Le produit est non commutatif dans $\mathcal{M}_n(\mathbb{K})$ lorsque $n\geqslant 2$.

**Proposition 12.7. — Produit de matrices diagonales.** Le produit de deux matrices diagonales est une matrice diagonale. Plus précisément,
Soit $D=\mathrm{Diag}(\lambda_1,\ldots,\lambda_n)\in\mathcal{M}_n(\mathbb{K})$ et $D'=\mathrm{Diag}(\mu_1,\ldots,\mu_n)\in\mathcal{M}_n(\mathbb{K})$ les matrices diagonales définies par la liste de leurs coefficients diagonaux. Alors
$$D\times D'=D'\times D=\mathrm{Diag}(\lambda_1\mu_1,\ldots,\lambda_n\mu_n)$$

**Remarque :** plus généralement, le produit de matrices triangulaires supérieures (respectivement inférieures) est également une matrice triangulaire supérieure (respectivement inférieure).

**Définition :** Soit $A\in\mathcal{M}_n(\mathbb{K})$ une matrice carrée d'ordre $n$. On définit les **puissances successives** de $A$ par $A^0=I_n$ et la relation de récurrence $\forall k\in\mathbb{N}$, $A^{k+1}=A\times A^k$.

**Corollaire 12.8. — Cas des matrices diagonales.** Soit $D=\mathrm{Diag}(\lambda_1,\ldots,\lambda_n)$ une matricce diagonale et $p\in\mathbb{N}$. Alors
$$D^p=\mathrm{Diag}(\lambda_1^p,\ldots,\lambda_n^p).$$

**Théorème 12.9. — Formule de Newton et identité géométrique.** Soit $A,B\in\mathcal{M}_n(\mathbb{K})$ telles que $A\times B=B\times A$. Alors
- $(A+B)^p=\sum\limits_{k=0}^{p}\dbinom{p}{k}A^k\times B^{p-k}$
- $A^{p+1}-B^{p+1}=(A-B)\times\sum\limits_{k=0}^{p}A^k\times B^{p-k}$

## Matrices carrées inversibles

**Définition :** Une matrice carrée $A\in\mathcal{M}_n(\mathbb{K})$ est dite **inversible** s'il existe $B\in\mathcal{M}_n(\mathbb{K})$ telle que $A\times B=I_n$ **et** $B\times A=I_n$. En ce cas, $B$ est unique : c'est l'**inverse** de $A$. On note $B=A^{-1}$.

**Définition :** L'ensemble des matrices carrées d'ordre $n$ inversibles est appelé le **groupe linéaire** d'ordre $n$ et on le note $\mathrm{GL}_n(\mathbb{K})$.

## L1 p. 5
# Méthodes

## Produit de deux matrices

### Disposition pratique pour le produit
Avant tout, pour que le produit de deux matrices $A$ et $B$ soit défini, il est nécessaire que les **dimensions** de $A$ et $B$ soient **compatibles** : $A$ doit avoir autant de colonnes que $B$ a de lignes.

**Méthode 12.1. — Comment effectuer un produit de deux matrices**
Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$ et $B\in\mathcal{M}_{p,q}(\mathbb{K})$. Le produit $A\times B$ est bien défini, il s'agit d'une matrice $C\in\mathcal{M}_{n,q}(\mathbb{K})$. Pour la déterminer
1. On peut présenter le calcul comme ci-dessous.
2. On calcule « l'un après l'autre » les $n\times q$ coefficients de $C$ : le coefficient $c_{i,j}$ est le résultat du produit de la $i$-ième ligne de $A$ par la $j$-ième colonne de $B$.

### Le produit ligne-colonne
Pour effectuer ce calcul, il est utile de disposer ce calcul comme indiqué ci-contre. Notons $C=A\times B$. Le coefficient $c_{i,j}$ de $C$ qui se trouve à la $i$-ième ligne et à la $j$-ième colonne est la somme des produits des coefficients de la $i$-ième ligne de $A$ par ceux de la $j$-ième colonne de $B$ :
$$c_{i,j}=\sum_{k=1}^{p}a_{i,k}b_{k,j}=a_{i,1}b_{1,j}+\cdots+a_{i,k}b_{k,j}+\cdots+a_{i,p}b_{p,j}$$

[FIGURE p.5 : disposition pratique du produit $C=A\times B$ : $B$ placée en haut à droite, $A$ en bas à gauche, $C$ en bas à droite ; la colonne $j$ de $B$ (encadrée en pointillés, $b_{1,j},\ldots,b_{k,j},\ldots,b_{p,j}$) et la ligne $i$ de $A$ (encadrée, $a_{i,1}\cdots a_{i,k}\cdots a_{i,p}$) pointent par des flèches vers le coefficient $c_{i,j}$ encadré]

Cette disposition vaut aussi pour les produits de trois matrices ou plus encore. Il suffit d'écrire tous les facteurs à droite de $B$ et d'effectuer les produits de proche en proche.

**Remarque :** le produit de deux matrices triangulaires supérieures (resp. inférieures) est une matrice triangulaire supérieure (resp. inférieure), le produit de matrices diagonales est une matrice diagonale.

**Mise en œuvre : exercices 12.1 à 12.4.**

### Produit contre une matrice ligne ou colonne
Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$ une matrice de $n$ lignes $p$ colonnes. On note
- $C_1,C_2,\ldots,C_p\in\mathcal{M}_{n,1}(K)$ les $p$ colonnes de $A$ ;
- $L_1,L_2,\ldots,L_n\in\mathcal{M}_{1,p}(K)$ les $n$ lignes de $A$.

Pour $\Lambda=(\lambda_1\ \ \lambda_2\ \cdots\ \lambda_n)\in\mathcal{M}_{1,n}(\mathbb{K})$ et $\Gamma=(\gamma_1\ \ \gamma_2\ \cdots\ \gamma_p)^T\in\mathcal{M}_{p,1}(\mathbb{K})$, on a :
- $A\times\Gamma=\gamma_1\cdot C_1+\gamma_2\cdot C_2+\cdots+\gamma_p\cdot C_p$ est une combinaison linéaire des colonnes de $A$ ;
- $\Lambda\times A=\lambda_1\cdot L_1+\lambda_2\cdot L_2+\cdots+\lambda_n\cdot L_n$ est une combinaison linéaire des lignes de $A$.

## L1 p. 6
## Puissances d'une matrice carrée

Tout d'abord, introduisons la notion de **matrice nilpotente**. On dit que $N$, matrice carrée d'ordre $n$, est nilpotente d'ordre $p$ si et seulement si $N^p=0$ et $N^{p-1}\neq 0$. Il est clair que $p$ est un entier au moins égal à $2$ (car $N^0=I_n$ par convention). Enfin, bien que certaines matrices nilpotentes « se devinent » (elles sont triangulaires avec la diagonale principale composée seulement de zéros), pour d'autres, il faut faire le produit.

**Méthode 12.2. — Comment calculer les puissances d'une matrice carrée**
Soit $A\in\mathcal{M}_n(\mathbb{K})$ une matrice carrée. Pour calculer les puissances successives de $A$, plusieurs pistes sont possibles.
- **Par récurrence**
  Calculer les premières puissances de $A$ puis conjecturer l'expression de $A^p$ en fonction de $p$ et enfin démontrer cette formule par récurrence.
- **À l'aide de la formule du binôme de Newton**
  Décomposer $A$ sous la forme $A=D+N$ comme somme de deux matrices qui commutent, une matrice $D$ diagonale et une matrice $N$ nilpotente. On a alors
  $$A^p=(D+N)^p\sum_{k=0}^{p}\tbinom{p}{k}N^kD^{p-k}.$$
- **En utilisant une relation polynomiale**
  Partir d'une relation polynômiale simple de variable $A$, c'est-à-dire d'une égalité écrivant $A^m$ comme combinaison linéaire de $A^{m-1},\ldots,A,I_n$. On établit une relation de récurrence en partant de $A^{m+1}=AA^m$.

**Exemple :** illustrons la première piste de la **méthode 12.2** pour calculer les puissances successives de la matrice $A=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}$. On a $A^2=\begin{pmatrix}3&3&3\\3&3&3\\3&3&3\end{pmatrix}=3\cdot\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}=3\cdot A$. On en déduit que $A^3=A\times A^2=3\cdot A^2=9\cdot A$. Une récurrence – immédiate ici – montre que pour tout $p\in\mathbb{N}^\star$, $A^p=3^{p-1}A$.

**Exemple :** illustrons la deuxième piste. Posons $A=\begin{pmatrix}1&2&6\\0&1&2\\0&0&1\end{pmatrix}$. On écrit :
$$A=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}+\begin{pmatrix}0&2&6\\0&0&2\\0&0&0\end{pmatrix}=I_3+D,\ \text{où } D=\begin{pmatrix}0&2&6\\0&0&2\\0&0&0\end{pmatrix}.$$
Un calcul rapide de $D^2$ et $D^3$ montre que la matrice $D$ est nilpotente d'ordre 3. On peut remarquer (et ceci est valable pour toute matrice nilpotente d'ordre 3) que $D^k=0$ pour $k\geqslant 3$. Comme $I_3$ et $D$ commutent (car $I_3D=DI_3=D$), on peut appliquer la formule du binôme de Newton (en supposant $n\geqslant 2$) :
$$A^p=\sum_{k=0}^{n}\binom{p}{k}I_3^{p-k}D^k=\sum_{k=0}^{p}\binom{p}{k}D^k=\binom{p}{0}I_3+\binom{p}{1}D+\binom{p}{2}D^2.$$
On en déduit $A^p=I_3+pD+\dfrac{p(p-1)}{2}D^2=\begin{pmatrix}1&2p&2p(p+2)\\0&1&2p\\0&0&1\end{pmatrix}$.

## L1 p. 7
**Exemple :** soit $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$. On calcule $A^2=\begin{pmatrix}6&5&5\\5&6&5\\5&5&6\end{pmatrix}$. On remarque que $A^2=5A-4I_3$.
Nous allons déduire de cette relation polynomiale l'expression des puissances successives de $A$.
On part de $A^2=\alpha_2A+\beta_2I_3$, puis on remarque par récurrence que :
$$\forall p\in\mathbb{N},\ A^p=\alpha_pA+\beta_pI_3.$$
Cette relation est évidemment vraie pour $p=0$ en posant $\alpha_0=0$ et $\beta_0=1$ et pour $p=1$ en posant $\alpha_1=1$ et $\beta_1=0$. On en déduit alors $A^p$ en exprimant $\alpha_p$ et $\beta_p$ en utilisant des relations de récurrence d'ordre 2. Ainsi, on peut écrire $A^{p+1}=A^pA=(\alpha_pA+\beta_pI_3)A=\alpha_pA^2+\beta_pA$. Comme $A^2=5A-4I_3$, il s'ensuit que
$$A^{p+1}=\alpha_p(5A-4I_3)+\beta_pA=(5\alpha_p+\beta_p)A-4\alpha_pI_3=\alpha_{p+1}A+\beta_{p+1}I_3$$
Par identification, $\begin{cases}5\alpha_p+\beta_p=\alpha_{p+1}\\-4\alpha_p=\beta_{p+1}\end{cases}$. Cela donne $\alpha_{p+2}-5\alpha_{p+1}+4\alpha_p=0$ et en utilisant le cours sur les récurrences linéaires d'ordre 2 des suites on remarque que $\alpha_p$ est une combinaison linéaire de $1$ et de $4^p$. En utilisant le fait que $\alpha_0=0$ et $\alpha_1=1$, on a : $\alpha_p=(4^p-1)/3$ et on trouve ensuite $\beta_p$. On conclut
$$A^p=\frac13(4^p-1)A+\frac43(1-4^{p-1})I_3=\frac13\begin{pmatrix}4^p+2&4^p-1&4^p-1\\4^p-1&4^p+2&4^p-1\\4^p-1&4^p-1&4^p+2\end{pmatrix}.$$

**Mise en œuvre : exercice 12.5, exercice 12.6** et les **exercices** de **12.12** à **12.14**.

## Matrices carrées inversibles

### Méthodes de calcul pratique de l'inverse
Soit $A\in\mathcal{M}_n(\mathbb{K})$ une matrice carrée. Pour vérifier l'inversibilité et calculer l'inverse de $A$, il existe plusieurs méthodes :
- le point de vue **système d'équations linéaires** ;
- la méthode de **Gauss-Jordan** ;
- l'utilisation d'une **relation polynomiale**.

Chacune de ces méthodes permet de savoir si $A$ est inversible ou pas et donne, le cas échéant, une formule pour l'inverse. En pratique, on utilise couramment l'une ou l'autre des deux premières.

### Point de vue systèmes d'équations linéaires
D'après le **théorème 12.11**, $A$ est inversible *si et seulement si* le système $A\times X=B$ est de **Cramer**. De plus, si tel est le cas, l'unique solution de ce système est $A^{-1}\times B$.

**Méthode 12.3. — Le point de vue SEL**
Pour un $n$-uplet de paramètres $Y=(y_1,\ldots,y_n)$, on résout le système $(S)$ $A\times X=Y$.
1. On échelonne $(S)$ par **l'algorithme de Gauss-Jordan**. Deux cas se présentent :
   - si $(S)$ n'est pas de **Cramer**, $A$ n'est pas inversible.
   - si $(S)$ est de **Cramer** $A$ est inversible. De plus,
2. L'unique solution de $(S)$ s'exprime en fonction des paramètres $y_1,\ldots,y_n$ : $X=A^{-1}\times Y$
3. On détermine $A^{-1}$ par identification.

## L1 p. 11
$$\begin{pmatrix}1&1&1\\4&1&-2\\5&1&-3\end{pmatrix}\sim\begin{pmatrix}1&1&1\\0&-3&-6\\0&-4&-8\end{pmatrix}\sim\begin{pmatrix}1&1&1\\0&1&2\\0&-4&-8\end{pmatrix}\sim\begin{pmatrix}1&1&1\\0&1&2\\0&0&0\end{pmatrix}$$
Cette dernière matrice est triangulaire et possède un coefficient nul sur la diagonale : elle n'est pas inversible. Donc $A$ n'est pas inversible.

**Notation :** ici $A\sim B$ signifie que $B$ s'obtient à partir de $A$ en lui appliquant un nombre fini d'opérations élémentaires sur les lignes ou sur les colonnes.

**Mise en œuvre : exercice 12.7, exercice 12.9** et **exercice 12.11**.

## Matrices et suites numériques

### Suites géométriques de matrices colonnes

**Méthode 12.7. — Comment déterminer le terme général d'une suite de matrices**
Soit $(U_n)_{n\in\mathbb{N}}$ la suite de matrices colonnes de taille $p\times 1$ définie par la donnée de son premier terme $U_0$ et la relation de récurrence $U_{n+1}=A\,U_n$ où $A$ est une matrice carrée d'ordre $p$. Pour expliciter la matrice $U_n$,
1. On observe que pour tout entier $n\in\mathbb{N}$, $U_n=A^n\,U_0$.
2. Il ne reste plus dès lors qu'à calculer la puissance $n$-ième de la matrice $A$.

**Exemple :** soit $U_0=\begin{pmatrix}1\\1\end{pmatrix}$ et $A=\begin{pmatrix}7&-12\\4&-7\end{pmatrix}$. On souhaite expliciter le terme de rang $n$ de la suite de matrices colonnes vérifiant la relation de récurrence $\forall n\in\mathbb{N}$, $U_{n+1}=A\times U_n$.
1. On observe que $U_n=A^n\times U_0$.
2. On démontre par récurrence par exemple, que $A^n=\begin{pmatrix}4-3\cdot(-1)^n&6\cdot(-1)^n-6\\2-2\cdot(-1)^n&4\cdot(-1)^n-3\end{pmatrix}$.

On peut conclure que $U_n=\begin{pmatrix}3\cdot(-1)^n-2\\2\cdot(-1)^n-1\end{pmatrix}$

La méthode précédente s'applique notamment pour l'étude de suites récurrente (double, triple, etc.) ou pour des suites récurrentes linéaires imbriquées.
- Soit $(u_n)$ la suite définie par la donnée de ses deux premiers termes et la relation de récurrence :
$$\forall n\in\mathbb{N},\ u_{n+2}=au_{n+1}+bu_n$$
Pour expliciter matriciellement le terme général de la suite $(u_n)$, on introduit une suite de matrice colonnes, $U_n=\begin{pmatrix}u_n\\u_{n+1}\end{pmatrix}$, telle que $U_0=\begin{pmatrix}u_0\\u_1\end{pmatrix}$ et $\forall n\in\mathbb{N}$, $U_{n+1}=\begin{pmatrix}0&1\\b&a\end{pmatrix}\times U_n$.
- Soit $(u_n)$ et $(v_n)$ définies par la donnée de leurs premiers termes $u_0$, $v_0$ et la relation de récurrence
$$\forall n\in\mathbb{N},\ \begin{cases}u_{n+1}=au_n+bv_n\\v_{n+1}=cu_n+dv_n\end{cases}$$
Pour expliciter le terme général de deux suites, on introduit une suite de matrice colonnes, $U_n=\begin{pmatrix}u_n\\v_n\end{pmatrix}$, telle que $U_0=\begin{pmatrix}u_0\\v_0\end{pmatrix}$ et $\forall n\in\mathbb{N}$, $U_{n+1}=\begin{pmatrix}a&b\\c&d\end{pmatrix}\times U_n$

**Mise en œuvre : exercice 12.12, exercice 12.13** et **exercice 12.14**.

## L2 p. 6
Comme dans $\mathbb{K}$ la multiplication est distributive et associative, les coefficients de $(AB)C$ et $A(BC)$ coïncident. Les autres démonstrations se font comme celle de l'associativité. □

### 2.5. La matrice identité

La matrice carrée suivante s'appelle la *matrice identité* :
$$I_n=\begin{pmatrix}1&0&\dots&0\\0&1&\dots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\dots&1\end{pmatrix}$$
Ses éléments diagonaux sont égaux à $1$ et tous ses autres éléments sont égaux à $0$. Elle se note $I_n$ ou simplement $I$. Dans le calcul matriciel, la matrice identité joue un rôle analogue à celui du nombre $1$ pour les réels. C'est l'élément neutre pour la multiplication. En d'autres termes :

**Proposition 3.**
Si $A$ est une matrice $n\times p$, alors
$$I_n\cdot A=A\quad\text{et}\quad A\cdot I_p=A.$$

*Démonstration.* Nous allons détailler la preuve. Soit $A\in M_{n,p}(\mathbb{K})$ de terme général $a_{ij}$. La matrice unité d'ordre $p$ est telle que tous les éléments de la diagonale principale sont égaux à $1$, les autres étant tous nuls. On peut formaliser cela en introduisant le symbole de Kronecker. Si $i$ et $j$ sont deux entiers, on appelle *symbole de Kronecker*, et on note $\delta_{i,j}$, le réel qui vaut $0$ si $i$ est différent de $j$, et $1$ si $i$ est égal à $j$. Donc
$$\delta_{i,j}=\begin{cases}0&\text{si } i\neq j\\1&\text{si } i=j.\end{cases}$$
Alors le terme général de la matrice identité $I_p$ est $\delta_{i,j}$ avec $i$ et $j$ entiers, compris entre $1$ et $p$.
La matrice produit $AI_p$ est une matrice appartenant à $M_{n,p}(\mathbb{K})$ dont le terme général $c_{ij}$ est donné par la formule $c_{ij}=\sum_{k=1}^{p}a_{ik}\delta_{kj}$. Dans cette somme, $i$ et $j$ sont fixés et $k$ prend toutes les valeurs comprises entre $1$ et $p$. Si $k\neq j$ alors $\delta_{kj}=0$, et si $k=j$ alors $\delta_{kj}=1$. Donc dans la somme qui définit $c_{ij}$, tous les termes correspondant à des valeurs de $k$ différentes de $j$ sont nuls et il reste donc $c_{ij}=a_{ij}\delta_{jj}=a_{ij}1=a_{ij}$. Donc les matrices $AI_p$ et $A$ ont le même terme général et sont donc égales. L'égalité $I_nA=A$ se démontre de la même façon. □

### 2.6. Puissance d'une matrice

Dans l'ensemble $M_n(\mathbb{K})$ des matrices carrées de taille $n\times n$ à coefficients dans $\mathbb{K}$, la multiplication des matrices est une opération interne : si $A,B\in M_n(\mathbb{K})$ alors $AB\in M_n(\mathbb{K})$.
En particulier, on peut multiplier une matrice carrée par elle-même : on note $A^2=A\times A$, $A^3=A\times A\times A$.
On peut ainsi définir les puissances successives d'une matrice :

**Définition 6.**
Pour tout $A\in M_n(\mathbb{K})$, on définit les puissances successives de $A$ par $A^0=I_n$ et $A^{p+1}=A^p\times A$ pour tout $p\in\mathbb{N}$. Autrement dit, $A^p=\underbrace{A\times A\times\dots\times A}_{p\text{ facteurs}}$.

## L2 p. 7
**Exemple 9.**
On cherche à calculer $A^p$ avec $A=\begin{pmatrix}1&0&1\\0&-1&0\\0&0&2\end{pmatrix}$. On calcule $A^2$, $A^3$ et $A^4$ et on obtient :
$$A^2=\begin{pmatrix}1&0&3\\0&1&0\\0&0&4\end{pmatrix}\quad A^3=A^2\times A=\begin{pmatrix}1&0&7\\0&-1&0\\0&0&8\end{pmatrix}\quad A^4=A^3\times A=\begin{pmatrix}1&0&15\\0&1&0\\0&0&16\end{pmatrix}.$$
L'observation de ces premières puissances permet de penser que la formule est : $A^p=\begin{pmatrix}1&0&2^p-1\\0&(-1)^p&0\\0&0&2^p\end{pmatrix}$.
Démontrons ce résultat par récurrence.
Il est vrai pour $p=0$ (on trouve l'identité). On le suppose vrai pour un entier $p$ et on va le démontrer pour $p+1$. On a, d'après la définition,
$$A^{p+1}=A^p\times A=\begin{pmatrix}1&0&2^p-1\\0&(-1)^p&0\\0&0&2^p\end{pmatrix}\times\begin{pmatrix}1&0&1\\0&-1&0\\0&0&2\end{pmatrix}=\begin{pmatrix}1&0&2^{p+1}-1\\0&(-1)^{p+1}&0\\0&0&2^{p+1}\end{pmatrix}.$$
Donc la propriété est démontrée.

### 2.7. Formule du binôme

Comme la multiplication n'est pas commutative, les identités binomiales usuelles sont fausses. En particulier, $(A+B)^2$ ne vaut en général pas $A^2+2AB+B^2$, mais on sait seulement que
$$(A+B)^2=A^2+AB+BA+B^2.$$

**Proposition 4** (Calcul de $(A+B)^p$ lorsque $AB=BA$).
Soient $A$ et $B$ deux éléments de $M_n(\mathbb{K})$ qui *commutent*, c'est-à-dire tels que $AB=BA$. Alors, pour tout entier $p\ge0$, on a la formule
$$(A+B)^p=\sum_{k=0}^{p}\binom{p}{k}A^{p-k}B^k$$
où $\binom{p}{k}$ désigne le coefficient du binôme.

La démonstration est similaire à celle de la formule du binôme pour $(a+b)^p$, avec $a,b\in\mathbb{R}$.

**Exemple 10.**
Soit $A=\begin{pmatrix}1&1&1&1\\0&1&2&1\\0&0&1&3\\0&0&0&1\end{pmatrix}$. On pose $N=A-I=\begin{pmatrix}0&1&1&1\\0&0&2&1\\0&0&0&3\\0&0&0&0\end{pmatrix}$. La matrice $N$ est nilpotente (c'est-à-dire il existe $k\in\mathbb{N}$ tel que $N^k=0$) comme le montrent les calculs suivants :
$$N^2=\begin{pmatrix}0&0&2&4\\0&0&0&6\\0&0&0&0\\0&0&0&0\end{pmatrix}\quad N^3=\begin{pmatrix}0&0&0&6\\0&0&0&0\\0&0&0&0\\0&0&0&0\end{pmatrix}\quad\text{et}\quad N^4=0.$$
Comme on a $A=I+N$ et les matrices $N$ et $I$ commutent (la matrice identité commute avec toutes les matrices), on peut appliquer la formule du binôme de Newton. On utilise que $I^k=I$ pour tout $k$ et surtout que $N^k=0$ si $k\ge4$. On obtient
$$A^p=\sum_{k=0}^{p}\binom{p}{k}N^kI^{p-k}=\sum_{k=0}^{3}\binom{p}{k}N^k=I+pN+\tfrac{p(p-1)}{2!}N^2+\tfrac{p(p-1)(p-2)}{3!}N^3.$$

## L2 p. 8
D'où
$$A^p=\begin{pmatrix}1&p&p^2&p(p^2-p+1)\\0&1&2p&p(3p-2)\\0&0&1&3p\\0&0&0&1\end{pmatrix}.$$

**Mini-exercices.**
1. Soient $A=\begin{pmatrix}0&2&-2\\6&-4&0\end{pmatrix}$, $B=\begin{pmatrix}2&1&0\\0&1&0\\2&-2&-3\end{pmatrix}$, $C=\begin{pmatrix}8&2\\-3&2\\-5&5\end{pmatrix}$, $D=\begin{pmatrix}5\\2\\-1\end{pmatrix}$, $E=\begin{pmatrix}x&y&z\end{pmatrix}$. Quels produits sont possibles ? Les calculer !
2. Soient $A=\begin{pmatrix}0&0&1\\0&1&0\\1&1&2\end{pmatrix}$ et $B=\begin{pmatrix}1&0&0\\0&0&2\\1&-1&0\end{pmatrix}$. Calculer $A^2$, $B^2$, $AB$ et $BA$.
3. Soient $A=\begin{pmatrix}2&0&0\\0&2&0\\0&0&2\end{pmatrix}$ et $B=\begin{pmatrix}0&0&0\\2&0&0\\3&1&0\end{pmatrix}$. Calculer $A^p$ et $B^p$ pour tout $p\ge0$. Montrer que $AB=BA$. Calculer $(A+B)^p$.

## 3. Inverse d'une matrice : définition

### 3.1. Définition

**Définition 7** (Matrice inverse).
Soit $A$ une matrice carrée de taille $n\times n$. S'il existe une matrice carrée $B$ de taille $n\times n$ telle que
$$AB=I\quad\text{et}\quad BA=I,$$
on dit que $A$ est *inversible*. On appelle $B$ l'*inverse de $A$* et on la note $A^{-1}$.

On verra plus tard qu'il suffit en fait de vérifier une seule des conditions $AB=I$ ou bien $BA=I$.

- Plus généralement, quand $A$ est inversible, pour tout $p\in\mathbb{N}$, on note :
$$A^{-p}=(A^{-1})^p=\underbrace{A^{-1}A^{-1}\cdots A^{-1}}_{p\text{ facteurs}}.$$
- L'ensemble des matrices inversibles de $M_n(\mathbb{K})$ est noté $GL_n(\mathbb{K})$.

### 3.2. Exemples

**Exemple 11.**
Soit $A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$. Étudier si $A$ est inversible, c'est étudier l'existence d'une matrice $B=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ à coefficients dans $\mathbb{K}$, telle que $AB=I$ et $BA=I$. Or $AB=I$ équivaut à :
$$AB=I\iff\begin{pmatrix}1&2\\0&3\end{pmatrix}\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}\iff\begin{pmatrix}a+2c&b+2d\\3c&3d\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}$$
Cette égalité équivaut au système :
$$\begin{cases}a+2c=1\\b+2d=0\\3c=0\\3d=1\end{cases}$$
Sa résolution est immédiate : $a=1$, $b=-\frac23$, $c=0$, $d=\frac13$. Il n'y a donc qu'une seule matrice possible, à savoir $B=\begin{pmatrix}1&-\frac23\\0&\frac13\end{pmatrix}$. Pour prouver qu'elle convient, il faut aussi montrer l'égalité $BA=I$, dont la vérification est laissée au lecteur. La matrice $A$ est donc inversible et $A^{-1}=\begin{pmatrix}1&-\frac23\\0&\frac13\end{pmatrix}$.

## L2 p. 19
## 6. Matrices triangulaires, transposition, trace, matrices symétriques

### 6.1. Matrices triangulaires, matrices diagonales

Soit $A$ une matrice de taille $n\times n$. On dit que $A$ est *triangulaire inférieure* si ses éléments au-dessus de la diagonale sont nuls, autrement dit :
$$i<j\implies a_{ij}=0.$$
Une matrice triangulaire inférieure a la forme suivante :
$$\begin{pmatrix}a_{11}&0&\cdots&\cdots&0\\a_{21}&a_{22}&\ddots&&\vdots\\\vdots&\vdots&\ddots&\ddots&\vdots\\\vdots&\vdots&&\ddots&0\\a_{n1}&a_{n2}&\cdots&\cdots&a_{nn}\end{pmatrix}$$
On dit que $A$ est *triangulaire supérieure* si ses éléments en-dessous de la diagonale sont nuls, autrement dit :
$$i>j\implies a_{ij}=0.$$
Une matrice triangulaire supérieure a la forme suivante :
$$\begin{pmatrix}a_{11}&a_{12}&\dots&\dots&\dots&a_{1n}\\0&a_{22}&\dots&\dots&\dots&a_{2n}\\\vdots&\ddots&\ddots&&&\vdots\\\vdots&&\ddots&\ddots&&\vdots\\\vdots&&&\ddots&\ddots&\vdots\\0&\dots&\dots&\dots&0&a_{nn}\end{pmatrix}$$

**Exemple 16.**
Deux matrices triangulaires inférieures (à gauche), une matrice triangulaire supérieure (à droite) :
$$\begin{pmatrix}4&0&0\\0&-1&0\\3&-2&3\end{pmatrix}\qquad\begin{pmatrix}5&0\\1&-2\end{pmatrix}\qquad\begin{pmatrix}1&1&-1\\0&-1&-1\\0&0&-1\end{pmatrix}$$
Une matrice qui est triangulaire inférieure *et* triangulaire supérieure est dite *diagonale*. Autrement dit : $i\neq j\implies a_{ij}=0$.

**Exemple 17.**
Exemples de matrices diagonales :
$$\begin{pmatrix}-1&0&0\\0&6&0\\0&0&0\end{pmatrix}\quad\text{et}\quad\begin{pmatrix}2&0\\0&3\end{pmatrix}$$

**Exemple 18** (Puissances d'une matrice diagonale).
Si $D$ est une matrice diagonale, il est très facile de calculer ses puissances $D^p$ (par récurrence sur $p$) :
$$D=\begin{pmatrix}\alpha_1&0&\dots&\dots&0\\0&\alpha_2&0&\dots&0\\\vdots&\ddots&\ddots&\ddots&\vdots\\0&\dots&0&\alpha_{n-1}&0\\0&\dots&\dots&0&\alpha_n\end{pmatrix}\implies D^p=\begin{pmatrix}\alpha_1^p&0&\dots&\dots&0\\0&\alpha_2^p&0&\dots&0\\\vdots&\ddots&\ddots&\ddots&\vdots\\0&\dots&0&\alpha_{n-1}^p&0\\0&\dots&\dots&0&\alpha_n^p\end{pmatrix}$$

## L2 p. 21
**Exemple 19.**
$$\begin{pmatrix}1&2&3\\4&5&-6\\-7&8&9\end{pmatrix}^T=\begin{pmatrix}1&4&-7\\2&5&8\\3&-6&9\end{pmatrix}$$
$$\begin{pmatrix}0&3\\1&-5\\-1&2\end{pmatrix}^T=\begin{pmatrix}0&1&-1\\3&-5&2\end{pmatrix}\qquad(1\quad-2\quad5)^T=\begin{pmatrix}1\\-2\\5\end{pmatrix}$$

L'opération de transposition obéit aux règles suivantes :

**Théorème 5.**
1. $(A+B)^T=A^T+B^T$
2. $(\alpha A)^T=\alpha A^T$
3. $(A^T)^T=A$
4. $\boxed{(AB)^T=B^TA^T}$
5. Si $A$ est inversible, alors $A^T$ l'est aussi et on a $(A^T)^{-1}=(A^{-1})^T$.

Notez bien l'inversion : $(AB)^T=B^TA^T$, comme pour $(AB)^{-1}=B^{-1}A^{-1}$.

### 6.3. La trace

Dans le cas d'une matrice carrée de taille $n\times n$, les éléments $a_{11},a_{22},\dots,a_{nn}$ sont appelés les *éléments diagonaux*.
Sa *diagonale principale* est la diagonale $(a_{11},a_{22},\dots,a_{nn})$.
$$\begin{pmatrix}a_{11}&a_{12}&\dots&a_{1n}\\a_{21}&a_{22}&\dots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{n1}&a_{n2}&\dots&a_{nn}\end{pmatrix}$$

**Définition 11.**
La *trace* de la matrice $A$ est le nombre obtenu en additionnant les éléments diagonaux de $A$. Autrement dit,
$$\boxed{\operatorname{tr}A=a_{11}+a_{22}+\dots+a_{nn}.}$$

**Exemple 20.**
- Si $A=\begin{pmatrix}2&1\\0&5\end{pmatrix}$, alors $\operatorname{tr}A=2+5=7$.
- Pour $B=\begin{pmatrix}1&1&2\\5&2&8\\11&0&-10\end{pmatrix}$, $\operatorname{tr}B=1+2-10=-7$.

**Théorème 6.**
Soient $A$ et $B$ deux matrices $n\times n$. Alors :
1. $\operatorname{tr}(A+B)=\operatorname{tr}A+\operatorname{tr}B$,
2. $\operatorname{tr}(\alpha A)=\alpha\operatorname{tr}A$ pour tout $\alpha\in\mathbb{K}$,
3. $\operatorname{tr}(A^T)=\operatorname{tr}A$,
4. $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.

## L2 p. 22
*Démonstration.*
1. Pour tout $1\le i\le n$, le coefficient $(i,i)$ de $A+B$ est $a_{ii}+b_{ii}$. Ainsi, on a bien $\operatorname{tr}(A+B)=\operatorname{tr}(A)+\operatorname{tr}(B)$.
2. On a $\operatorname{tr}(\alpha A)=\alpha a_{11}+\dots+\alpha a_{nn}=\alpha(a_{11}+\dots+a_{nn})=\alpha\operatorname{tr}A$.
3. Étant donné que la transposition ne change pas les éléments diagonaux, la trace de $A$ est égale à la trace de $A^T$.
4. Notons $c_{ij}$ les coefficients de $AB$. Alors par définition
$$c_{ii}=a_{i1}b_{1i}+a_{i2}b_{2i}+\dots+a_{in}b_{ni}.$$
Ainsi,
$$\begin{aligned}\operatorname{tr}(AB)=\;&a_{11}b_{11}+a_{12}b_{21}+\dots+a_{1n}b_{n1}\\&+a_{21}b_{12}+a_{22}b_{22}+\dots+a_{2n}b_{n2}\\&\qquad\vdots\\&+a_{n1}b_{1n}+a_{n2}b_{2n}+\dots+a_{nn}b_{nn}.\end{aligned}$$
On peut réarranger les termes pour obtenir
$$\begin{aligned}\operatorname{tr}(AB)=\;&a_{11}b_{11}+a_{21}b_{12}+\dots+a_{n1}b_{1n}\\&+a_{12}b_{21}+a_{22}b_{22}+\dots+a_{n2}b_{2n}\\&\qquad\vdots\\&+a_{1n}b_{n1}+a_{2n}b_{n2}+\dots+a_{nn}b_{nn}.\end{aligned}$$
En utilisant la commutativité de la multiplication dans $\mathbb{K}$, la première ligne devient
$$b_{11}a_{11}+b_{12}a_{21}+\dots+b_{1n}a_{n1}$$
qui vaut le coefficient $(1,1)$ de $BA$. On note $d_{ij}$ les coefficients de $BA$. En faisant de même avec les autres lignes, on voit finalement que
$$\operatorname{tr}(AB)=d_{11}+\dots+d_{nn}=\operatorname{tr}(BA).$$
□

### 6.4. Matrices symétriques

**Définition 12.**
Une matrice $A$ de taille $n\times n$ est *symétrique* si elle est égale à sa transposée, c'est-à-dire si
$$A=A^T,$$
ou encore si $a_{ij}=a_{ji}$ pour tout $i,j=1,\dots,n$. Les coefficients sont donc symétriques par rapport à la diagonale.

**Exemple 21.**
Les matrices suivantes sont symétriques :
$$\begin{pmatrix}0&2\\2&4\end{pmatrix}\qquad\begin{pmatrix}-1&0&5\\0&2&-1\\5&-1&0\end{pmatrix}$$

**Exemple 22.**
Pour une matrice $B$ quelconque, les matrices $B\cdot B^T$ et $B^T\cdot B$ sont symétriques.
Preuve : $(BB^T)^T=(B^T)^TB^T=BB^T$. Idem pour $B^TB$.

## L2 p. 23
### 6.5. Matrices antisymétriques

**Définition 13.**
Une matrice $A$ de taille $n\times n$ est *antisymétrique* si
$$A^T=-A,$$
c'est-à-dire si $a_{ij}=-a_{ji}$ pour tout $i,j=1,\dots,n$.

**Exemple 23.**
$$\begin{pmatrix}0&-1\\1&0\end{pmatrix}\qquad\begin{pmatrix}0&4&2\\-4&0&-5\\-2&5&0\end{pmatrix}$$
Remarquons que les éléments diagonaux d'une matrice antisymétrique sont toujours tous nuls.

**Exemple 24.**
Toute matrice est la somme d'une matrice symétrique et d'une matrice antisymétrique.
Preuve : Soit $A$ une matrice. Définissons $B=\frac12(A+A^T)$ et $C=\frac12(A-A^T)$. Alors d'une part $A=B+C$ ; d'autre part $B$ est symétrique, car $B^T=\frac12(A^T+(A^T)^T)=\frac12(A^T+A)=B$ ; et enfin $C$ est antisymétrique, car $C^T=\frac12(A^T-(A^T)^T)=-C$.
Exemple :
$$\text{Pour}\quad A=\begin{pmatrix}2&10\\8&-3\end{pmatrix}\quad\text{alors}\quad A=\underbrace{\begin{pmatrix}2&9\\9&-3\end{pmatrix}}_{\text{symétrique}}+\underbrace{\begin{pmatrix}0&1\\-1&0\end{pmatrix}}_{\text{antisymétrique}}.$$

**Mini-exercices.**
1. Montrer que la somme de deux matrices triangulaires supérieures reste triangulaire supérieure. Montrer que c'est aussi valable pour le produit.
2. Montrer que si $A$ est triangulaire supérieure, alors $A^T$ est triangulaire inférieure. Et si $A$ est diagonale ?
3. Soit $A=\begin{pmatrix}x_1\\x_2\\\vdots\\x_n\end{pmatrix}$. Calculer $A^T\cdot A$, puis $A\cdot A^T$.
4. Soit $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. Calculer $\operatorname{tr}(A\cdot A^T)$.
5. Soit $A$ une matrice de taille $2\times2$ inversible. Montrer que si $A$ est symétrique, alors $A^{-1}$ aussi. Et si $A$ est antisymétrique ?
6. Montrer que la décomposition d'une matrice sous la forme « symétrique + antisymétrique » est unique.

**Auteurs du chapitre**
- D'après un cours de Eva Bayer-Fluckiger, Philippe Chabloz, Lara Thomas de l'École Polytechnique Fédérale de Lausanne,
- et un cours de Sophie Chemla de l'université Pierre et Marie Curie, reprenant des parties de cours de H. Ledret et d'une équipe de l'université de Bordeaux animée par J. Queyrut,
- mixés et révisés par Arnaud Bodin, relu par Vianney Combet.

## L3 p. 2
### 1.2 Produit matriciel

**Définition (Produit matriciel)** Pour tous $A\in\mathcal M_{p,q}(\mathbb K)$ et $B\in\mathcal M_{q,r}(\mathbb K)$, on note $A\times B$ ou $AB$ la matrice de $\mathcal M_{p,r}(\mathbb K)$ définie pour tous $i\in[\![1,p]\!]$ et $j\in[\![1,r]\!]$ par la relation :
$$(AB)_{ij}=\sum_{k=1}^q a_{ik}b_{kj}.$$
[FIGURE p.2 : schéma « Produit et somme » : la ligne 1 de A = (a11 … a1q) et la colonne 1 de B = (b11 … bq1), encadrées et fléchées, donnent le coefficient Σ_{k=1}^q a1k bk1 en position (1,1) de la matrice produit (coins : Σ a1k bkr, Σ apk bk1, Σ apk bkr)]

**Exemple** $\begin{pmatrix}2&1\\1&3\\2&0\end{pmatrix}\times\begin{pmatrix}1&0&1\\2&-1&3\end{pmatrix}=\begin{pmatrix}4&-1&5\\7&-3&10\\2&0&2\end{pmatrix}$.

**Attention !**
- Le produit de deux matrices n'est défini qu'en cas de *compatibilité des formats* :
  Matrice de taille $p\times q$ $\times$ Matrice de taille $q\times r$ $=$ Matrice de taille $p\times r$
  **Deux cas particuliers importants :**
  - Le produit de deux matrices carrées de taille $n$ est encore une matrice carrée de taille $n$. On dit que $\mathcal M_n(\mathbb K)$ est *stable par produit*.
  - Le produit d'une matrice de taille $n\times p$ par une colonne de taille $p$ est une colonne de taille $n$.
- Le produit matriciel n'est pas commutatif — même en cas de compatibilité des formats ! Par exemple :
  $$\begin{pmatrix}0&1\\0&1\end{pmatrix}\begin{pmatrix}0&0\\1&0\end{pmatrix}=\begin{pmatrix}1&0\\1&0\end{pmatrix}\ne\begin{pmatrix}0&0\\0&1\end{pmatrix}=\begin{pmatrix}0&0\\1&0\end{pmatrix}\begin{pmatrix}0&1\\0&1\end{pmatrix}.$$
- Un produit de matrices peut être nul sans qu'aucune d'entre elles le soit. Par exemple : $\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}1&1\\0&0\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}$.

Si le résultat suivant paraît minuscule, il est fondamental en pratique.

**Théorème (Profitons des lignes et des colonnes)** Soient $A\in\mathcal M_{n,p}(\mathbb K)$, $B\in\mathcal M_{q,r}(\mathbb K)$, $i\in[\![1,n]\!]$ et $j\in[\![1,p]\!]$.
$$A\times\begin{pmatrix}0\\\vdots\\1\\\vdots\\0\end{pmatrix}=C_j(A)\quad(j\text{ème colonne de }A)\qquad(0\ \cdots\ 1\ \cdots\ 0)\times A=L_i(A)\quad(i\text{ème ligne de }A).$$
(le $1$ de la colonne est en « Position $j$ », celui de la ligne en « Position $i$ »)
Plus généralement, pour tout $X\in\mathcal M_{p,1}(\mathbb K)$ : $AX=\sum_{j=1}^p x_jC_j(A)$.
Un produit matriciel quelconque gagne enfin souvent à être effectué colonne par colonne :
$$AB=\big(A\,C_1(B)\ \cdots\ A\,C_r(B)\big).$$

**Exemple** $\begin{pmatrix}1&3\\2&4\end{pmatrix}\begin{pmatrix}5\\6\end{pmatrix}=5\begin{pmatrix}1\\2\end{pmatrix}+6\begin{pmatrix}3\\4\end{pmatrix}$ et $\begin{pmatrix}1&3\\2&4\end{pmatrix}\begin{pmatrix}5&1\\0&1\end{pmatrix}=\begin{pmatrix}5.1&1+3\\5.2&2+4\end{pmatrix}=\begin{pmatrix}5&4\\10&6\end{pmatrix}$.

Par convention, quand une matrice contient beaucoup de zéros, on omet souvent de les noter par souci de lisibilité.

**Théorème (Propriétés du produit matriciel, matrice identité)**
- **Associativité :** Pour tous $A\in\mathcal M_{p,q}(\mathbb K)$, $B\in\mathcal M_{q,r}(\mathbb K)$, $C\in\mathcal M_{r,s}(\mathbb K)$ : $(AB)C=A(BC)$.
- **Bilinéarité :** Pour tous $A,B\in\mathcal M_{p,q}(\mathbb K)$, $C,D\in\mathcal M_{q,r}(\mathbb K)$ et $\lambda,\mu\in\mathbb K$ :
  $(\lambda A+\mu B)C=\lambda AC+\mu BC$ et $B(\lambda C+\mu D)=\lambda BC+\mu BD$.
- **Élément neutre :** On appelle *matrice identité (de taille $n$)* la matrice carrée $I_n=\begin{pmatrix}1&&\\&\ddots&\\&&1\end{pmatrix}$.
  Pour tout $A\in\mathcal M_{n,p}(\mathbb K)$ : $I_nA=AI_p=A$.

## L3 p. 3
**Démonstration** Pour l'associativité, soit $(i,j)\in[\![1,p]\!]\times[\![1,s]\!]$.
$$\begin{aligned}\big((AB)C\big)_{ij}&=\sum_{l=1}^r(AB)_{il}c_{lj}=\sum_{l=1}^r\Big(\sum_{k=1}^qa_{ik}b_{kl}\Big)c_{lj}=\sum_{l=1}^r\sum_{k=1}^qa_{ik}b_{kl}c_{lj}=\sum_{k=1}^q\sum_{l=1}^ra_{ik}b_{kl}c_{lj}\\&=\sum_{k=1}^qa_{ik}\Big(\sum_{l=1}^rb_{kl}c_{lj}\Big)=\sum_{k=1}^qa_{ik}(BC)_{kj}=\big(A(BC)\big)_{ij}.\end{aligned}$$ ∎

**Exemple** Soit $A\in\mathcal M_n(\mathbb K)$. Si on note $s$ la somme de tous les éléments de $A$ et $J$ la matrice carrée de taille $n$ dont tous les coefficients sont égaux à $1$, un simple calcul montre que $JAJ=sJ$.

On l'a dit plus haut, $\mathcal M_n(\mathbb K)$ est stable par produit, donc toute matrice carrée peut être multipliée par elle-même autant de fois qu'on veut. Pour tout $A\in\mathcal M_n(\mathbb K)$, on peut ainsi parler des *puissances de $A$* :
$$A^0=I_n\quad\text{et}\quad A^k=\underbrace{A\times\ldots\times A}_{k\text{ termes}}\quad\text{pour tout }k\in\mathbb N^*.$$

**Exemple** Si on note $J$ la matrice $\begin{pmatrix}1&\cdots&1\\\vdots&\ddots&\vdots\\1&\cdots&1\end{pmatrix}$ carrée de taille $n$, alors pour tout $k\in\mathbb N^*$ : $J^k=n^{k-1}J$.

**Démonstration** Remarquer que $J^2=nJ$, puis raisonner par récurrence.

**Définition (Matrice nilpotente)** Soit $A\in\mathcal M_n(\mathbb K)$. On dit que $A$ est *nilpotente* si $A^p=0$ pour un certain $p\in\mathbb N^*$. Le plus petit entier $p$ pour laquelle cette relation est vraie est appelé l'*indice de nilpotence de $A$*.

**Exemple** La matrice $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ est nilpotente car $\begin{pmatrix}0&1\\0&0\end{pmatrix}^2=\begin{pmatrix}0&0\\0&0\end{pmatrix}$. A fortiori, pour tout $k\ge2$ : $\begin{pmatrix}0&1\\0&0\end{pmatrix}^k=\begin{pmatrix}0&0\\0&0\end{pmatrix}$.

**Théorème (Formule du binôme et formule $A^k-B^k$)** Soient $A,B\in\mathcal M_n(\mathbb K)$. On suppose que $A$ et $B$ commutent, i.e. que $AB=BA$.
$$(A+B)^k=\sum_{i=0}^k\binom kiA^iB^{k-i}\quad(\textit{formule du binôme})\quad\text{et}\quad A^k-B^k=(A-B)\sum_{i=0}^{k-1}A^iB^{k-i-1}.$$

**Démonstration** Même preuve qu'en début d'année avec des réels. ∎

**Attention !** L'hypothèse selon laquelle $A$ et $B$ commutent est essentielle, c'est déjà très clair pour $k=2$ :
$$(A+B)^2=(A+B)(A+B)=A^2+AB+BA+B^2\overset{AB=BA}{=}A^2+2AB+B^2$$
et
$$(A+B)(A-B)=A^2-AB+BA-B^2\overset{AB=BA}{=}A^2-B^2.$$

**Exemple** On pose $A=\begin{pmatrix}1&1&2\\0&1&0\\0&0&1\end{pmatrix}$. Pour tout $k\in\mathbb N$ : $A^k=\begin{pmatrix}1&k&2k\\0&1&0\\0&0&1\end{pmatrix}$.
La technique de cet exemple n'a rien d'universel, elle marche seulement pour les matrices $\begin{pmatrix}a&\times&\cdots&\times\\&a&\ddots&\vdots\\&&\ddots&\times\\&&&a\end{pmatrix}$ ou $\begin{pmatrix}a&&&\\\times&a&&\\\vdots&\ddots&\ddots&\\\times&\cdots&\times&a\end{pmatrix}$ avec le même $a$ partout sur la diagonale.

**Démonstration** Écrivons $A=I_3+N$ avec $N=\begin{pmatrix}0&1&2\\0&0&0\\0&0&0\end{pmatrix}$. Les matrices $I_3$ et $N$ commutent car $I_3$ commute avec toute matrice carrée de taille 3. En outre, $N$ est nilpotente car $N^2=0$, donc $N^i=0$ pour tout $i\ge2$. Finalement, pour tout $k\in\mathbb N$ : $A^k=\sum_{i=0}^k\binom kiI_3^iN^{k-i}=I_3+kN=\begin{pmatrix}1&k&2k\\0&1&0\\0&0&1\end{pmatrix}$.

**Théorème (Produit par blocs)** Soient $A,B,C,D,A',B',C',D'$ des MATRICES à coefficients dans $\mathbb K$ de tailles indiquées ci-dessous.
$$\begin{pmatrix}A&C\\B&D\end{pmatrix}\times\begin{pmatrix}A'&C'\\B'&D'\end{pmatrix}=\begin{pmatrix}AA'+CB'&AC'+CD'\\BA'+DB'&BC'+DD'\end{pmatrix}$$
[FIGURE p.3 : doubles flèches donnant les tailles des blocs : première matrice, lignes p et p', colonnes q et q' ; seconde matrice, lignes q et q', colonnes r et r']

En résumé, tout se passe avec les blocs comme si chacun d'entre eux était un scalaire.

**Exemple** Pour tous $A,B,C,D\in\mathcal M_n(\mathbb K)$ : $\begin{pmatrix}A&C\\B&D\end{pmatrix}\begin{pmatrix}I_n&0\\-I_n&0\end{pmatrix}=\begin{pmatrix}A-C&0\\B-D&0\end{pmatrix}$ et $\begin{pmatrix}0&-I_n\\I_n&0\end{pmatrix}\begin{pmatrix}A&C\\B&D\end{pmatrix}=\begin{pmatrix}-B&-D\\A&C\end{pmatrix}$.

## L3 p. 4
### 1.3 Transposition

**Définition (Transposée)** Soit $A\in\mathcal M_{n,p}(\mathbb K)$. On appelle *transposée de $A$* la matrice $(a_{ji})_{1\le i\le p,\,1\le j\le n}$ de $\mathcal M_{p,n}(\mathbb K)$, notée $A^\top$ ou ${}^tA$.

**Exemple** $\begin{pmatrix}3&0&1\\5&2&7\end{pmatrix}^\top=\begin{pmatrix}3&5\\0&2\\1&7\end{pmatrix}$ et pour tous $\lambda_1,\dots,\lambda_n\in\mathbb C$ : $\begin{pmatrix}\lambda_1\\\vdots\\\lambda_n\end{pmatrix}^\top=(\lambda_1\ \cdots\ \lambda_n)$.

**Théorème (Propriétés de la transposition)**
- **Linéarité :** Pour tous $A,B\in\mathcal M_{n,p}(\mathbb K)$ et $\lambda,\mu\in\mathbb K$ : $(\lambda A+\mu B)^\top=\lambda A^\top+\mu B^\top$.
- **Involutivité :** Pour tous $A\in\mathcal M_{n,p}(\mathbb K)$ : $(A^\top)^\top=A$.
- **Effet sur un produit :** Pour tous $A\in\mathcal M_{p,q}(\mathbb K)$ et $B\in\mathcal M_{q,r}(\mathbb K)$ : $(AB)^\top=B^\top A^\top$.

**Démonstration** Seule l'assertion sur le produit mérite une preuve. Pour tout $(i,j)\in[\![1,r]\!]\times[\![1,p]\!]$ :
$$\big((AB)^\top\big)_{ij}=(AB)_{ji}=\sum_{k=1}^qa_{jk}b_{ki}=\sum_{k=1}^qb_{ki}a_{jk}=\sum_{k=1}^q(B^\top)_{ik}(A^\top)_{kj}=(B^\top A^\top)_{ij}.$$ ∎

**Définition (Matrice symétrique/antisymétrique)** Soit $A\in\mathcal M_n(\mathbb K)$. On dit que $A$ est *symétrique* si $A^\top=A$ et *antisymétrique* si $A^\top=-A$.
L'ensemble des matrices symétriques (resp. antisymétriques) de $\mathcal M_n(\mathbb K)$ est noté $\mathcal S_n(\mathbb K)$ (resp. $\mathcal A_n(\mathbb K)$).

**Exemple** $\begin{pmatrix}1&2&3\\2&5&0\\3&0&6\end{pmatrix}$ est symétrique et $\begin{pmatrix}0&1&-5\\-1&0&2\\5&-2&0\end{pmatrix}$ est antisymétrique.
(annotation fléchée : « Diagonale nulle car tout coefficient diagonal est égal à son opposé. »)

### 1.4 Matrices diagonales et triangulaires

**Définition (Matrice diagonale, matrice scalaire, matrice triangulaire)**
- **Matrice diagonale :** Une matrice carrée est dite *diagonale* si ses coefficients non diagonaux sont tous nuls.
  En particulier, les matrices $\lambda I_n$, $\lambda$ décrivant $\mathbb K$, sont appelées *matrices scalaires*.
- **Matrice triangulaire :** Une matrice carrée $A\in\mathcal M_n(\mathbb K)$ est dite *triangulaire supérieure* si ses coefficients situés strictement en-dessous de la diagonale sont nuls, i.e. si pour tous $i,j\in[\![1,n]\!]$ : $j<i\implies a_{ij}=0$.
  On définit de façon analogue la notion de *matrice triangulaire inférieure*.
  Matrice triangulaire supérieure : $\begin{pmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\&a_{22}&\cdots&a_{2n}\\&&\ddots&\vdots\\&&&a_{nn}\end{pmatrix}$ ; matrice triangulaire inférieure : $\begin{pmatrix}a_{11}&&&\\a_{21}&a_{22}&&\\\vdots&\vdots&\ddots&\\a_{n1}&a_{n2}&\cdots&a_{nn}\end{pmatrix}$.

Les matrices diagonales sont les matrices qui sont à la fois triangulaires supérieures et triangulaires inférieures.

Pour tous $\alpha_1,\dots,\alpha_n\in\mathbb K$, on note souvent $\mathrm{diag}(\alpha_1,\dots,\alpha_n)$ la matrice $\begin{pmatrix}\alpha_1&&\\&\ddots&\\&&\alpha_n\end{pmatrix}$. Par exemple : $I_n=\mathrm{diag}(1,\dots,1)$.
Pour tous $\alpha_1,\dots,\alpha_n,\beta_1,\dots,\beta_n,\lambda\in\mathbb K$ :
$$\lambda\,\mathrm{diag}(\alpha_1,\dots,\alpha_n)+\mathrm{diag}(\beta_1,\dots,\beta_n)=\mathrm{diag}(\lambda\alpha_1+\beta_1,\dots,\lambda\alpha_n+\beta_n)$$
$$\text{et}\quad\mathrm{diag}(\alpha_1,\dots,\alpha_n)\times\mathrm{diag}(\beta_1,\dots,\beta_n)=\mathrm{diag}(\alpha_1\beta_1,\dots,\alpha_n\beta_n).$$
Ces identités se généralisent en partie aux matrices triangulaires de la façon suivante.

**Théorème (Combinaisons linéaires et produit de matrices triangulaires)** Soient $A,B\in\mathcal M_n(\mathbb K)$ triangulaires supérieures (resp. inférieures) et $\lambda,\mu\in\mathbb K$. Les matrices $\lambda A+\mu B$ et $AB$ sont alors triangulaires supérieures (resp. inférieures). En outre, pour tout $i\in[\![1,n]\!]$ : $(AB)_{ii}=a_{ii}b_{ii}$.

## L3 p. 5
**Démonstration** Supposons $A$ et $B$ triangulaires supérieures — le cas inférieur s'en déduit par transposition. Les matrices $\lambda A+\mu B$ et $AB$ sont triangulaires supérieures car pour tous $i,j\in[\![1,n]\!]$ pour lesquels $j<i$ :
$$(\lambda A+\mu B)_{ij}=\lambda\underbrace{a_{ij}}_{=0}+\mu\underbrace{b_{ij}}_{=0}=0\quad\text{et}\quad(AB)_{ij}=\sum_{k=1}^na_{ik}b_{kj}=\sum_{k=1}^{i-1}\underbrace{a_{ik}}_{=0}b_{kj}+\sum_{k=i}^na_{ik}\underbrace{b_{kj}}_{=0}=0.$$
Enfin, pour tout $i\in[\![1,n]\!]$, d'après le même calcul : $(AB)_{ii}=\sum_{k=1}^{i-1}\underbrace{a_{ik}}_{=0}b_{ki}+a_{ii}b_{ii}+\sum_{k=i+1}^na_{ik}\underbrace{b_{ki}}_{=0}=a_{ii}b_{ii}$. ∎

### 1.5 Trace d'une matrice carrée

La notion de *trace* paraît louche et anecdotique au premier abord, mais c'est en fait un outil intéressant, alors autant l'introduire tout de suite.

**Définition-théorème (Trace d'une matrice carrée)** Soit $A\in\mathcal M_n(\mathbb K)$. On appelle *trace de $A$* et on note $\mathrm{tr}(A)$ ou $\mathrm{Tr}(A)$ la somme des éléments diagonaux de $A$.
- (i) **Linéarité :** Pour tous $A,B\in\mathcal M_n(\mathbb K)$ et $\lambda,\mu\in\mathbb K$ : $\mathrm{tr}(\lambda A+\mu B)=\lambda\,\mathrm{tr}(A)+\mu\,\mathrm{tr}(B)$.
- (ii) **Effet sur un produit :** Pour tous $A\in\mathcal M_{n,p}(\mathbb K)$ et $B\in\mathcal M_{p,n}(\mathbb K)$ : $\mathrm{tr}(AB)=\mathrm{tr}(BA)$.

**Démonstration**
- (i) $\mathrm{tr}(\lambda A+\mu B)=\sum_{k=1}^n(\lambda a_{kk}+\mu b_{kk})=\lambda\sum_{k=1}^na_{kk}+\mu\sum_{k=1}^nb_{kk}=\lambda\,\mathrm{tr}(A)+\mu\,\mathrm{tr}(B)$.
- (ii) La matrice $AB$ est carrée de taille $n$ alors que $BA$ est carrée de taille $p$, mais ces matrices ont même trace car $\mathrm{tr}(AB)=\sum_{k=1}^n(AB)_{kk}=\sum_{k=1}^n\sum_{l=1}^pa_{kl}b_{lk}=\sum_{l=1}^p\sum_{k=1}^nb_{lk}a_{kl}=\sum_{l=1}^p(BA)_{ll}=\mathrm{tr}(BA)$. ∎

**Exemple** Une matrice de la forme $AB-BA$ avec $A,B\in\mathcal M_n(K)$ ne peut pas valoir $I_n$ car $\mathrm{tr}(AB-BA)=\mathrm{tr}(AB)-\mathrm{tr}(BA)=0$ alors que $\mathrm{tr}(I_n)=n$.

## 2 Systèmes linéaires

### 2.1 Écriture matricielle et interprétation géométrique

Tout système linéaire peut être écrit sous forme matricielle. Par exemple, pour tout $(x,y,z)\in\mathbb R^3$ :
$$\begin{cases}2x+y-3z=3\\5y+z=2\\9x+10y+2z=1\end{cases}\iff\begin{pmatrix}2&1&-3\\0&5&1\\9&10&2\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}3\\2\\1\end{pmatrix}.$$
Nous aurons désormais tendance à identifier toute famille de $n$ éléments de $\mathbb K$ à une colonne, i.e. à considérer que $\mathbb K^n=\mathcal M_{n,1}(\mathbb K)$. Plus généralement, pour tous $A\in\mathcal M_{n,p}(\mathbb K)$ et $B\in\mathbb K^n=\mathcal M_{n,1}(\mathbb K)$, le système linéaire :
$$\begin{cases}a_{11}x_1+a_{12}x_2+\cdots+a_{1p}x_p=b_1\\a_{21}x_1+a_{22}x_2+\cdots+a_{2p}x_p=b_2\\\quad\vdots\\a_{n1}x_1+a_{n2}x_2+\cdots+a_{np}x_p=b_n,\end{cases}$$
d'inconnue $X\in\mathbb K^p=\mathcal M_{p,1}(\mathbb K)$ peut être écrit matriciellement $AX=B$. On appelle $A$ la *matrice* du système et $B$ son *second membre*, et on dit que le système est *homogène* si $B=0$, i.e. si $b_1=\ldots=b_n=0$.

Pour toute matrice $A\in\mathcal M_{n,p}(\mathbb K)$, l'application $X\longmapsto AX$ de $\mathbb K^p=\mathcal M_{p,1}(\mathbb K)$ dans $\mathbb K^n=\mathcal M_{n,1}(\mathbb K)$ est *linéaire*, ce qui signifie que pour tous $X,Y\in\mathbb K^p$ et $\lambda,\mu\in\mathbb K$ : $A(\lambda X+\mu Y)=\lambda(AX)+\mu(AY)$. De la linéarité découle le résultat suivant, à la fois trivial et fondamental.

## L4 p. 6
**Ex. 7.** Si $A=\begin{pmatrix}1&2&3\end{pmatrix}\in\mathcal M_{1,3}(\mathbb R)$ et $B=\begin{pmatrix}1\\2\\3\end{pmatrix}\in\mathcal M_{3,1}(\mathbb R)$, alors :
$$AB=\begin{pmatrix}14\end{pmatrix}\in\mathcal M_1(\mathbb R)\quad\text{et}\quad BA=\begin{pmatrix}1&2&3\\2&4&6\\3&6&9\end{pmatrix}\in\mathcal M_3(\mathbb R).$$

**Ex. 8.** Si $A=\begin{pmatrix}\alpha_1&0&0\\0&\alpha_2&0\\0&0&\alpha_3\end{pmatrix}$ et $B=\begin{pmatrix}\beta_1&0&0\\0&\beta_2&0\\0&0&\beta_3\end{pmatrix}$, alors :
$$AB=\begin{pmatrix}\alpha_1\beta_1&0&0\\0&\alpha_2\beta_2&0\\0&0&\alpha_3\beta_3\end{pmatrix}.$$

**Ex. 9.** Pour $A\in\mathcal M_{n,p}(\mathbb K)$, on a $AI_p=A$ et $I_nA=A$.

**Attention** Pour pouvoir faire le produit $AB$ il faut que le nombre de colonnes de la matrice $A$ soit égal au nombre de lignes de la matrice $B$.

**Ex. 10.** On a :
$$\begin{pmatrix}2&-1&3\\-2&2&-1\end{pmatrix}\begin{pmatrix}-1&2&1\\4&-2&3\\-2&1&-1\end{pmatrix}=\begin{pmatrix}-12&9&-4\\12&-9&5\end{pmatrix}$$
alors que le produit :
$$\begin{pmatrix}-1&2&1\\4&-2&3\\-2&1&-1\end{pmatrix}\begin{pmatrix}2&-1&3\\-2&2&-1\end{pmatrix}$$
n'a pas de sens puisque le nombre de colonnes de la matrice de gauche est différent du nombre de lignes de la matrice de droite.

**Attention**
- Un produit de deux matrices peut être nul sans qu'aucune des deux ne le soit. Ainsi, si l'on a $AB=0$ avec $A\neq0$, on ne peut pas en déduire que $B=0$. Par exemple, les matrices $A=\begin{pmatrix}1&-1\\-2&2\end{pmatrix}\in\mathcal M_2(\mathbb R)$ et $B=\begin{pmatrix}1\\1\end{pmatrix}\in\mathcal M_{2,1}(\mathbb R)$ sont toutes les deux non nulles, mais vérifient $AB=0$.
- En conservant les matrices $A$ et $B$ ci-dessus, et si $C=\begin{pmatrix}0\\0\end{pmatrix}\in\mathcal M_{2,1}(\mathbb R)$, on a évidemment $AC=0$, donc $AB=AC$, et pourtant $B\neq C$. Une relation de la forme $AB=AC$ ne peut donc *a priori* pas être « simplifiée » par $A$.

## L4 p. 14
- un système à $p-1$ inconnues formé par les $n-1$ dernières lignes :
  $$(\hat{\mathcal S}):\left\{\begin{aligned}\hat a_{2,2}x_2+\dots+\hat a_{2,p}x_p&=\hat b_2\\\vdots\qquad&\\\hat a_{n,2}x_2+\dots+\hat a_{n,p}x_p&=\hat b_n.\end{aligned}\right.$$
    La résolution du système $(\hat{\mathcal S})$ mène alors à la résolution du système $(\mathcal S)$. En effet, une $p$-liste $(x_1,\dots,x_p)$ est solution de $(\mathcal S)$ si, et seulement si, on a à la fois les deux propriétés suivantes :
    - $(x_2,\dots,x_p)$ est solution de $(\hat{\mathcal S})$ ;
    - $(x_1,\dots,x_p)$ est solution de $(\mathcal E)$.

    Plus précisément, comme $\hat a_{1,1}$ est non nul, à chaque solution $(x_2,\dots,x_p)$ de $(\hat{\mathcal S})$ correspond une unique solution de $(\mathcal S)$ qui est la $p$-liste suivante :
  $$\left(\frac{1}{\hat a_{1,1}}\left(\hat b_1-\hat a_{1,2}x_2-\dots-\hat a_{1,p}x_p\right),\ x_2,\dots,\ x_p\right).\qquad(*)$$
    L'ensemble des solutions de $(\mathcal S)$ est donc l'ensemble des $p$-listes de la forme $(*)$, avec $(x_2,\dots,x_p)$ solution de $(\mathcal S)$.
  - Il s'agit désormais de résoudre le système $(\hat{\mathcal S})$ : pour ce faire, on peut itérer le processus précédent.

**Remarque** Dans certains cas, il peut s'avérer plus efficace de ne pas suivre scrupuleusement la méthode du pivot de Gauss lors de la résolution d'un système linéaire, en raisonnant éventuellement par analyse-synthèse. C'est le cas dans l'exercice 19.1 de la page 732. [marge : Exo 19.1]

## III Anneau des matrices carrées
### 1 Structure d'anneau non commutatif

L'addition des matrices est une loi de composition interne sur $\mathcal M_{n,p}(\mathbb K)$, donc *a fortiori* sur $\mathcal M_n(\mathbb K)$. D'autre part, si $A$ et $B$ appartiennent à $\mathcal M_n(\mathbb K)$, alors leur produit $AB$ également. Ainsi, le produit matriciel, noté $\times$ dans ce qui suit, est une seconde loi de composition interne sur $\mathcal M_n(\mathbb K)$.

**Définition 11.** Dans $\mathcal M_n(\mathbb K)$, on appelle **matrice identité**, et l'on note $I_n$, la matrice :
$$I_n=\begin{pmatrix}1&&(0)\\&\ddots&\\(0)&&1\end{pmatrix}.$$

## L4 p. 15
**Remarques**
- On a donc $I_n=(\delta_{i,j})_{1\leqslant i,j\leqslant n}$, ou encore $I_n=\sum_{k=1}^{n}E_{k,k}^{(n,n)}$.
- On a : $\forall M\in\mathcal M_n(\mathbb K)\quad M\,I_n=I_n\,M=M$. Ainsi, la matrice $I_n$ est l'élément neutre de $\mathcal M_n(\mathbb K)$ pour le produit matriciel.

**Proposition 13.** $(\mathcal M_n(\mathbb K),+,\times)$ est un anneau.
(Démonstration page 728)

**Remarques**
- L'application $\begin{array}{rcl}\mathcal M_1(\mathbb K)&\longrightarrow&\mathbb K\\\begin{pmatrix}a\end{pmatrix}&\longmapsto&a\end{array}$ est un isomorphisme d'anneaux. Dans la pratique, on identifie $\mathcal M_1(\mathbb K)$ à $\mathbb K$.
- Pour $n\geqslant2$, $(\mathcal M_n(\mathbb K),+,\times)$ est un anneau non commutatif, comme le prouve l'exemple suivant : $E_{1,2}E_{2,2}=E_{1,2}$ alors que $E_{2,2}E_{1,2}=0$.

Les propriétés de calcul vraies dans un anneau quelconque sont *a fortiori* vraies dans l'anneau $(\mathcal M_n(\mathbb K),+,\times)$ :

**Corollaire 14 (Formule du binôme).** Pour $(A,B)\in\mathcal M_n(\mathbb K)^2$ tel que $AB=BA$, on a, pour tout $p\in\mathbb N$ :
$$(A+B)^p=\sum_{k=0}^{p}\binom pk A^kB^{p-k}.$$
[marge : Exo 19.2]

**Corollaire 15 (Factorisation de $A^p-B^p$).** Pour $(A,B)\in\mathcal M_n(\mathbb K)^2$ tel que $AB=BA$, on a, pour tout $p\in\mathbb N$ :
$$A^p-B^p=(A-B)\sum_{k=0}^{p-1}A^kB^{p-1-k}.$$

**Attention** Pour $n\geqslant2$, l'anneau $(\mathcal M_n(\mathbb K),+,\times)$ étant non commutatif, il est indispensable, avant d'appliquer les formules des corollaires 14 et 15, de vérifier que $A$ et $B$ commutent. [marge : Exo 19.3]

**Puissances d'une matrice** Comme dans tout anneau, pour $k\in\mathbb N$, l'itéré $k$-ième d'une matrice $A$ pour la multiplication est appelé **puissance** $k$-ième de $A$, et se note $A^k$. Par convention, $A^0$ est l'élément neutre, i.e. $A^0=I_n$. [marge : Exo 19.4]

**Définition 12.** Une matrice $A$ est dite **nilpotente** s'il existe $k\in\mathbb N^*$ tel que $A^k=0$.

## L4 p. 16
**Ex. 14.** La matrice $A=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$ est nilpotente, car $A^2=0$.

**Ex. 15.** La matrice $A=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$ est nilpotente, car $A^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$ puis $A^3=0$.

**Ex. 16.** Parmi les matrices élémentaires de $\mathcal M_n(\mathbb K)$, celles qui ne sont pas nilpotentes sont celles de la forme $E_{i,i}$ avec $i\in[\![1,n]\!]$. En effet :
- si $i\neq j$, alors $E_{i,j}^2=0$, donc $E_{i,j}$ est nilpotente ;
- pour tout $i\in[\![1,n]\!]$, on a $E_{i,i}^2=E_{i,i}$, et une récurrence élémentaire donne :
$$\forall k\in\mathbb N^*\quad E_{i,i}^k=E_{i,i}\neq0.$$

**Remarque** Si $A\in\mathcal M_n(\mathbb K)$ est nilpotente, alors l'ensemble $\{k\in\mathbb N^*:A^k=0\}$ est une partie non vide de $\mathbb N$, donc possède un plus petit élément $k_0$. Cet entier $k_0$ est appelée **l'indice de nilpotence** de $A$. Il vérifie :
$$\forall k\in[\![0,k_0-1]\!]\quad A^k\neq0\quad\text{et}\quad\forall k\geqslant k_0\quad A^k=\underbrace{A^{k_0}}_{=0}A^{k-k_0}=0.$$

### 2 Formes particulières de matrices carrées

**Définition 13.** Une matrice $A=(a_{i,j})_{1\leqslant i,j\leqslant n}\in\mathcal M_n(\mathbb K)$ est dite :
- **diagonale** si : $\forall(i,j)\in[\![1,n]\!]^2\quad i\neq j\Longrightarrow a_{i,j}=0$ ;
- **scalaire** s'il existe $\lambda\in\mathbb K$ tel que $A=\lambda I_n$.

On note $\mathcal D_n(\mathbb K)$ l'ensemble des matrice diagonales.

**Notation** La matrice diagonale $\begin{pmatrix}\lambda_1&&(0)\\&\ddots&\\(0)&&\lambda_n\end{pmatrix}$ est notée $\mathrm{Diag}(\lambda_1,\dots,\lambda_n)$.

**Remarques**
- En particulier, une matrice scalaire est diagonale.
- Les matrices scalaires commutent avec toutes les autres : en effet, pour $\lambda\in\mathbb K$ et $A\in\mathcal M_n(\mathbb K)$, on a $(\lambda I_n)M=\lambda M=M(\lambda I_n)$.
- Plus généralement, pour $\lambda\in\mathbb K$ et $A\in\mathcal M_{n,p}(\mathbb K)$, on vérifie facilement qu'on a :
$$(\lambda I_n)A=\lambda A\quad\text{et}\quad A(\lambda I_p)=\lambda A.$$

## L4 p. 17
**Ex. 17.** Soit $(C,L)\in\mathcal M_{n,1}(\mathbb K)\times\mathcal M_{1,n}(\mathbb K)$ ; posons $A=CL$. Montrons qu'il existe un scalaire $\lambda$ tel que $A^2=\lambda A$.
Par propriété du produit matriciel, on peut écrire :
$$A^2=(CL)^2=(CL)(CL)=C(LC)L.$$
Or, la matrice $CL$ appartient à $\mathcal M_1(\mathbb K)$ ; c'est en particulier une matrice scalaire, de la forme $\lambda I_1$. On a alors, en utilisant la dernière pastille de la remarque précédente :
$$A^2=\lambda(CL)=\lambda A.$$

**Point méthode** Pour $A\in\mathcal M_{n,p}(\mathbb K)$, on sait exprimer rapidement le produit de $A$ par une matrice diagonale. En effet, si $C_1,\dots,C_p$ désignent les colonnes de $A$, et $L_1,\dots,L_n$ ses lignes, alors :
- les colonnes de la matrice $A\,\mathrm{Diag}(\lambda_1,\dots,\lambda_p)$ sont $\lambda_1C_1,\dots,\lambda_pC_p$ ;
- les lignes de la matrice $\mathrm{Diag}(\lambda_1,\dots,\lambda_n)\,A$ sont $\lambda_1L_1,\dots,\lambda_nL_n$. [marge : Exo 19.5]

**Ex. 18.** On retrouve ainsi l'effet de la multiplication d'une matrice par une matrice de dilatation.

**Proposition 16.** Deux matrices diagonales commutent. Plus précisément, si $A=\mathrm{Diag}(\lambda_1,\dots,\lambda_n)$ et $B=\mathrm{Diag}(\mu_1,\dots,\mu_n)$, alors on a $AB=BA=\mathrm{Diag}(\lambda_1\mu_1,\dots,\lambda_n\mu_n)$.

**Démonstration.** C'est évident, en écrivant le produit matriciel. $\square$

**Définition 14.** Soit $A=(a_{i,j})_{1\leqslant i,j\leqslant n}\in\mathcal M_n(\mathbb K)$. La matrice $A$ est dite :
- **triangulaire supérieure** si : $\forall(i,j)\in[\![1,n]\!]^2\quad i>j\Longrightarrow a_{i,j}=0$ ;
- **triangulaire inférieure** si : $\forall(i,j)\in[\![1,n]\!]^2\quad i<j\Longrightarrow a_{i,j}=0$.

**Notation** Dans $\mathcal M_n(\mathbb K)$, on note $\mathcal T_n^+(\mathbb K)$ l'ensemble des matrices triangulaires supérieures, et $\mathcal T_n^-(\mathbb K)$ l'ensemble des matrices triangulaires inférieures.

**Remarques**
- Une matrice carrée est dite triangulaire si elle est triangulaire supérieure ou triangulaire inférieure.
- Une matrice est triangulaire inférieure si, et seulement si, sa transposée est triangulaire supérieure, et réciproquement.
- On a $\mathcal T_n^+(\mathbb K)\cap\mathcal T_n^-(\mathbb K)=\mathcal D_n(\mathbb K)$.
- On voit facilement que les ensembles $\mathcal T_n^+(\mathbb K)$ et $\mathcal T_n^-(\mathbb K)$ contiennent la matrice nulle et sont stables par combinaison linéaire : il sera dit au chapitre 22 que ce sont des sous-espaces vectoriels de $\mathcal M_n(\mathbb K)$.

## L4 p. 18
**Proposition 17.** Les ensembles $\mathcal T_n^+(\mathbb K)$ et $\mathcal T_n^-(\mathbb K)$ sont stables par produit.
(Démonstration page 729)

**Remarques**
- Si $A$ et $B$ sont deux matrices triangulaires supérieures (ou deux matrices triangulaires inférieures), alors la diagonale du produit $AB$ est le produit terme à terme des deux diagonales :
$$\forall i\in[\![1,n]\!]\quad[AB]_{i,i}=[A]_{i,i}[B]_{i,i}.$$
- Les ensembles $\mathcal T_n^+(\mathbb K)$ et $\mathcal T_n^-(\mathbb K)$ sont des sous-anneaux de $(\mathcal M_n(\mathbb K),+,\times)$.

**Définition 15.** Une matrice $A=(a_{i,j})_{1\leqslant i,j\leqslant n}\in\mathcal M_n(\mathbb K)$ est dite :
- **symétrique** si $A^T=A$, c'est-à-dire : $\forall(i,j)\in[\![1,n]\!]^2\quad a_{i,j}=a_{j,i}$ ;
- **antisymétrique** si $A^T=-A$, c'est-à-dire : $\forall(i,j)\in[\![1,n]\!]^2\quad a_{i,j}=-a_{j,i}$.

On note $\mathcal S_n(\mathbb K)$ l'ensemble des matrices symétriques, et $\mathcal A_n(\mathbb K)$ l'ensemble des matrices antisymétriques.

**Remarques**
- Les coefficients diagonaux d'une matrice antisymétrique sont nuls.
- On a $\mathcal S_n(\mathbb K)\cap\mathcal A_n(\mathbb K)=\{0\}$.

**Ex. 19.** Montrons que tout matrice $M\in\mathcal M_n(\mathbb K)$ s'écrit de manière unique comme somme d'une matrice symétrique et d'une matrice antisymétrique. Soit $M\in\mathcal M_n(\mathbb K)$. Procédons par analyse-synthèse.
- Supposons que $M$ s'écrive $M=S+A$ avec $(S,A)\in\mathcal S_n(\mathbb K)\times\mathcal A_n(\mathbb K)$. En transposant, on a $M^T=S^T+A^T=S-A$, ce qui donne :
$$S=\frac{M+M^T}{2}\quad\text{et}\quad A=\frac{M-M^T}{2}\cdot$$
Cela assure l'unicité.
- Réciproquement, il est immédiat de vérifier que le couple de matrices $(S,A)$ défini précédemment convient : $S$ est symétrique, $A$ est antisymétrique, et leur somme vaut $M$.

## L4 p. 28
- Soit $(i,j)\in[\![1,n]\!]^2$ tel que $i\neq j$. On a :
$$\begin{aligned}P_{i,j}A&=(I_n-E_{i,i}-E_{j,j}+E_{i,j}+E_{j,i})A\\&=A-E_{i,i}A-E_{j,j}A+E_{i,j}A+E_{j,i}A.\end{aligned}$$
  - Pour $k\in[\![1,n]\!]\setminus\{i,j\}$, les $k$-ièmes lignes des matrices $E_{i,i}A$, $E_{j,j}A$, $E_{i,j}A$ et $E_{j,i}A$ sont nulles ; par conséquent, la $k$-ième ligne de $P_{i,j}A$ vaut $L_k$ ;
  - les $i$-èmes lignes des matrices $E_{j,j}A$ et $E_{j,i}A$ sont nulles, tandis que les $i$-èmes lignes de $E_{i,i}A$ et $E_{i,j}A$ et valent respectivement $L_i$ et $L_j$ ; par conséquent, la $i$-ème ligne de $P_{i,j}A$ vaut $L_i-L_i+L_j$, i.e. $L_j$ ;
  - par un raisonnement analogue, la $j$-ème ligne de $P_{i,j}A$ vaut $L_j-L_j+L_i$, i.e. $L_i$.

Ainsi, la matrice $P_{i,j}A$ est bien obtenue à partir de $A$ par l'échange $L_i\leftrightarrow L_j$.

**Proposition 12** Soit $(\mathcal S)$ un système linéaire et $(\widetilde{\mathcal S})$ un système obtenu à partir de $(\mathcal S)$ par une opération élémentaire sur les lignes. Montrons que $(\mathcal S)$ et $(\widetilde{\mathcal S})$ ont les mêmes solutions.
- C'est évident si l'opération réalisée est un échange de deux lignes.
- Supposons que l'opération réalisée soit une transvection : $L_i\leftarrow L_i+\lambda L_j$ ($\lambda\in\mathbb K$ et $i\neq j$).
  - Montrons que toute solution $(x_1,\dots,x_p)$ de $(\mathcal S)$ est aussi solution de $(\widetilde{\mathcal S})$. Toutes les équations de $(\widetilde{\mathcal S})$ sauf éventuellement la $i$-ème sont vérifiées (car ce sont les mêmes que celles de $(\mathcal S)$). Quant à la $i$-ème équation de $(\widetilde{\mathcal S})$, elle est également vérifiée car :
  $$\underbrace{a_{i,1}x_1+\dots+a_{i,p}x_p}_{=b_i}+\lambda\underbrace{(a_{j,1}x_1+\dots+a_{j,p}x_p)}_{=b_j}=b_i+\lambda\,b_j.$$
  - Réciproquement, le point précédent nous donne que toute solution de $(\widetilde{\mathcal S})$ est également solution de $(\mathcal S)$, car on passe de $(\widetilde{\mathcal S})$ à $(\mathcal S)$ en appliquant la transvection $L_i\leftarrow L_i-\lambda L_j$.
- Le cas où l'opération est une dilatation : $L_i\leftarrow\mu L_i$ (avec $\mu\neq0$) se traite de la même manière que le cas précédent (l'opération permettant de passer de $(\widetilde{\mathcal S})$ à $(\mathcal S)$ étant alors la dilatation $L_i\leftarrow\frac1\mu L_i$).

**Proposition 13** Les axiomes de la définition d'un anneau (la définition 12 de la page 686) sont vérifiés :
- il a déjà été mentionné que $(\mathcal M_n(\mathbb K),+)$ est un groupe commutatif ;
- le produit matriciel est une loi de composition interne sur $\mathcal M_n(\mathbb K)$, associative (cf. proposition 3), distributive par rapport à l'addition (cf. proposition 2), et possédant la matrice $I_n$ comme élément neutre.

## L4 p. 29
**Proposition 17**
- Soit $(A,B)\in\mathcal T_n^+(\mathbb K)^2$. En notant $a_{i,j}$ et $b_{i,j}$ les coefficients des matrices $A$ et $B$, on a, pour $1\leqslant k<i\leqslant n$ :
$$[AB]_{i,k}=\sum_{j=1}^{n}a_{i,j}\,b_{j,k}.\qquad(*)$$
Soit $j\in[\![1,n]\!]$ :
  - si $j>k$, alors $b_{j,k}=0$ car $B$ est triangulaire supérieure ;
  - si $j\leqslant k$, alors $j<i$ (puisque $k<i$) et donc $a_{i,j}=0$ car $A$ est triangulaire supérieure.

  Donc tous les termes intervenant dans la somme de la relation $(*)$ sont nuls, et l'on en déduit que $[AB]_{i,k}$ est nul. Par suite, $AB$ est une matrice triangulaire supérieure.
  On peut de plus remarquer que, pour tout $i\in[\![1,n]\!]$ : $[AB]_{i,i}=a_{i,i}\,b_{i,i}$.
- Si $(A,B)\in\mathcal T_n^-(\mathbb K)^2$, alors la relation $AB=\left((AB)^T\right)^T=(B^TA^T)^T$ donne, d'après le point précédent, que $AB$ est la transposée d'une matrice triangulaire supérieure, donc est triangulaire inférieure.

**Proposition 22**
- $(i)\Rightarrow(ii)$. Supposons $A\in\mathcal{GL}_n(\mathbb K)$. Soit $(X,Y)\in\mathcal M_{n,1}(\mathbb K)^2$.
  - Supposons $AX=Y$. En multipliant à gauche par $A^{-1}$, on a déjà $A^{-1}(AX)=A^{-1}Y$. D'autre part, par associativité, $A^{-1}(AX)=(A^{-1}A)X=(I_n)X=X$. On en déduit que $X=A^{-1}Y$. D'où l'unicité.
  - Réciproquement, si $X=A^{-1}Y$, alors, en multipliant à gauche par $A$, on a $AX=Y$. D'où l'existence.
- $(ii)\Rightarrow(i)$. Supposons que, pour tout $Y\in\mathcal M_{n,1}(\mathbb K)$, le système linéaire $AX=Y$ possède une unique solution.
  - Pour $i\in[\![1,n]\!]$, notons $E_i$ la $i$-ème colonne de la matrice $I_n$. Par hypothèse, pour tout $i\in[\![1,n]\!]$, il existe $X_i\in\mathcal M_{n,1}(\mathbb K)$ telle que $AX_i=E_i$. Alors, en notant $B$ la matrice carrée de taille $n$ dont les colonnes sont $X_1,\dots,X_n$, on constate (cf. proposition 6 de la page 708) que $AB=I_n$.
  - Prouvons alors que $BA=I_n$, ce qui offrira l'inversibilité de $A$ (et donnera $A^{-1}=B$).
    - En multipliant à droite par $A$ dans la relation $AB=I_n$, il vient $(AB)A=I_nA$, ce qui s'écrit aussi (à gauche, par associativité, et à droite, car $I_nA=A=AI_n$) :
    $$A(BA)=AI_n\quad\text{ou encore}\quad A(BA-I_n)=0_{\mathcal M_n(\mathbb K)}.$$
    Chaque colonne de la matrice $BA-I_n$ est alors solution du système linéaire :
    $$AX=0_{\mathcal M_{n,1}(\mathbb K)}.$$
    La colonne nulle étant également solution de ce système linéaire homogène, on en déduit, par unicité de la solution (ce qui est vrai par hypothèse), que les colonnes de $BA-I_n$ sont toutes nulles. On a donc $BA=I_n$.

**Lemme 23** Supposons : $\forall X\in\mathcal M_{n,1}(\mathbb K)\quad A_1X=A_2X$. Notons $E_1,\dots,E_n$ les colonnes de la matrice $I_n$. L'hypothèse faite donne en particulier :
$$\forall i\in[\![1,n]\!]\quad A_1E_i=A_2E_i.\qquad(\star)$$
Or, pour tout $i\in[\![1,n]\!]$, les matrices colonnes $A_1E_i$ et $A_2E_i$ sont respectivement la $i$-ème colonne de $A_1$ et la $i$-ème colonne de $A_2$ (cf. proposition 6 de la page 708). La propriété $(\star)$ offre alors que les matrices $A_1$ et $A_2$ ont les mêmes colonnes, donc sont égales.

## L5 p. 6
**Ex. 9.** Si $A=\begin{pmatrix}1&2&3\end{pmatrix}\in M_{1,3}(\mathbb R)$ et $B=\begin{pmatrix}1\\2\\3\end{pmatrix}\in M_{3,1}(\mathbb R)$, alors :
$$AB=\begin{pmatrix}14\end{pmatrix}\in M_1(\mathbb R)\quad\text{et}\quad BA=\begin{pmatrix}1&2&3\\2&4&6\\3&6&9\end{pmatrix}\in M_3(\mathbb R).$$

**Ex. 10.** Si $A=\begin{pmatrix}\alpha_1&0&0\\0&\alpha_2&0\\0&0&\alpha_3\end{pmatrix}$ et $B=\begin{pmatrix}\beta_1&0&0\\0&\beta_2&0\\0&0&\beta_3\end{pmatrix}$, alors :
$$AB=\begin{pmatrix}\alpha_1\beta_1&0&0\\0&\alpha_2\beta_2&0\\0&0&\alpha_3\beta_3\end{pmatrix}.$$

**Ex. 11.** Pour $A\in M_{n,p}(\mathbb K)$, on a $AI_p=A$ et $I_nA=A$.

**Attention.** Pour pouvoir faire le produit $AB$ il faut que le nombre de colonnes de la matrice $A$ soit égal au nombre de lignes de la matrice $B$.

**Ex. 12.** On a :
$$\begin{pmatrix}2&-1&3\\-2&2&-1\end{pmatrix}\begin{pmatrix}-1&2&1\\4&-2&3\\-2&1&-1\end{pmatrix}=\begin{pmatrix}-12&9&-4\\12&-9&5\end{pmatrix}$$
alors que le produit :
$$\begin{pmatrix}-1&2&1\\4&-2&3\\-2&1&-1\end{pmatrix}\begin{pmatrix}2&-1&3\\-2&2&-1\end{pmatrix}$$
n'a pas de sens puisque le nombre de colonnes de la matrice de gauche est différent du nombre de lignes de la matrice de droite.

**Attention**
- Un produit de deux matrices peut être nul sans qu'aucune des deux ne le soit. Ainsi, si l'on a $AB=0$ avec $A\ne0$, on ne peut pas en déduire que $B=0$. Par exemple, les matrices $A=\begin{pmatrix}1&-1\\-2&2\end{pmatrix}\in M_2(\mathbb R)$ et $B=\begin{pmatrix}1\\1\end{pmatrix}\in M_{2,1}(\mathbb R)$ sont toutes les deux non nulles, mais vérifient $AB=0$.
- En conservant les matrices $A$ et $B$ ci-dessus, et si $C=\begin{pmatrix}0\\0\end{pmatrix}\in M_{2,1}(\mathbb R)$, on a évidemment $AC=0$, donc $AB=AC$, et pourtant $B\ne C$. Une relation de la forme $AB=AC$ ne peut donc *a priori* pas être « simplifiée » par $A$.

## L5 p. 15
**Remarques**
- On a donc $I_n=(\delta_{i,j})_{1\le i,j\le n}$, ou encore $I_n=\sum_{k=1}^{n}E_{k,k}^{(n,n)}$.
- On a : $\forall M\in M_n(\mathbb K)\quad M\,I_n=I_n\,M=M$. On dit que la matrice $I_n$ est élément neutre de $M_n(\mathbb K)$ pour le produit matriciel.
- L'application $M_1(\mathbb K)\longrightarrow\mathbb K,\ \begin{pmatrix}a\end{pmatrix}\longmapsto a$ est une bijection. Dans la pratique, on identifie $M_1(\mathbb K)$ à $\mathbb K$.
- Pour $n\ge2$, le produit matriciel est non commutatif sur $M_n(\mathbb K)$. Par exemple, on a $E_{1,2}E_{2,2}=E_{1,2}$ alors que $E_{2,2}E_{1,2}=0$.

**Puissances d'une matrice.** Pour $A\in M_n(\mathbb K)$ et $k\in\mathbb N$, la **puissance $k$-ième** de $A$, notée $A^k$, est la matrice : (marge : Exo 19.2)
$$A^k=\underbrace{A\times\dots\times A}_{k\text{ fois}}\quad\text{avec par convention }A^0=I_n.$$
On a naturellement les propriétés calculatoires suivantes :
$$\forall(p,q)\in\mathbb N^2\quad A^pA^q=A^{p+q}\quad\text{et}\quad(A^p)^q=A^{pq}.$$

**Proposition 13 (Formule du binôme).** Pour $(A,B)\in M_n(\mathbb K)^2$ tel que $AB=BA$, on a, pour tout $p\in\mathbb N$ : (marge : Exo 19.3)
$$(A+B)^p=\sum_{k=0}^{p}\binom pkA^kB^{p-k}.$$

**Démonstration.** Analogue à celle faite dans le cas réel (cf. proposition 9 de la page 112). $\square$

**Terminologie.** Lorsque $AB=BA$, on dit que $A$ et $B$ commutent.

**Proposition 14 (Factorisation de $A^p-B^p$).** Pour $(A,B)\in M_n(\mathbb K)^2$ tel que $AB=BA$, on a, pour tout $p\in\mathbb N$ :
$$A^p-B^p=(A-B)\sum_{k=0}^{p-1}A^kB^{p-1-k}.$$

**Démonstration.** Analogue à celle faite dans le cas réel (cf. proposition 5 de la page 105). $\square$

**Attention.** Pour $n\ge2$, le produit matriciel étant non commutatif sur $M_n(\mathbb K)$, il est indispensable, avant d'appliquer les formules des propositions 13 et 14, de vérifier que $A$ et $B$ commutent. (marge : Exo 19.4)

**Définition 12.** Une matrice $A$ est dite **nilpotente** s'il existe $k\in\mathbb N^*$ tel que $A^k=0$.

## L5 p. 16
**Ex. 16.** La matrice $A=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$ est nilpotente, car $A^2=0$.

**Ex. 17.** La matrice $A=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$ est nilpotente, car $A^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$ puis $A^3=0$.

**Ex. 18.** Parmi les matrices élémentaires de $M_n(\mathbb K)$, celles qui ne sont pas nilpotentes sont celles de la forme $E_{i,i}$ avec $i\in[\![1,n]\!]$. En effet :
- si $i\ne j$, alors $E_{i,j}^2=0$, donc $E_{i,j}$ est nilpotente ;
- pour tout $i\in[\![1,n]\!]$, on a $E_{i,i}^2=E_{i,i}$, et une récurrence élémentaire donne : $\forall k\in\mathbb N^*\quad E_{i,i}^k=E_{i,i}\ne0$.

**Remarque.** Si $A\in M_n(\mathbb K)$ est nilpotente, alors l'ensemble $\{k\in\mathbb N^*:A^k=0\}$ est une partie non vide de $\mathbb N$, donc possède un plus petit élément $k_0$. Cet entier $k_0$ est appelé **l'indice de nilpotence** de $A$. Il vérifie :
$$\forall k\in[\![0,k_0-1]\!]\quad A^k\ne0\quad\text{et}\quad\forall k\ge k_0\quad A^k=\underbrace{A^{k_0}}_{=0}A^{k-k_0}=0.$$

### 2 Formes particulières de matrices carrées

**Définition 13.** Une matrice $A=(a_{i,j})_{1\le i,j\le n}\in M_n(\mathbb K)$ est dite :
- **diagonale** si : $\forall(i,j)\in[\![1,n]\!]^2\quad i\ne j\implies a_{i,j}=0$ ;
- **scalaire** s'il existe $\lambda\in\mathbb K$ tel que $A=\lambda I_n$.

On note $D_n(\mathbb K)$ l'ensemble des matrice diagonales.

**Notation.** La matrice diagonale $\begin{pmatrix}\lambda_1&&(0)\\&\ddots&\\(0)&&\lambda_n\end{pmatrix}$ est notée $\mathrm{Diag}(\lambda_1,\dots,\lambda_n)$.

**Remarques**
- En particulier, une matrice scalaire est diagonale.
- Les matrices scalaires commutent avec toutes les autres : en effet, pour $\lambda\in\mathbb K$ et $A\in M_n(\mathbb K)$, on a $(\lambda I_n)M=\lambda M=M(\lambda I_n)$.
- Plus généralement, pour $\lambda\in\mathbb K$ et $A\in M_{n,p}(\mathbb K)$, on vérifie facilement qu'on a :
$$(\lambda I_n)A=\lambda A\quad\text{et}\quad A(\lambda I_p)=\lambda A.$$

## L5 p. 17
**Ex. 19.** Soit $(C,L)\in M_{n,1}(\mathbb K)\times M_{1,n}(\mathbb K)$ ; posons $A=CL$.
Montrons qu'il existe un scalaire $\lambda$ tel que $A^2=\lambda A$.
Par propriété du produit matriciel, on peut écrire :
$$A^2=(CL)^2=(CL)(CL)=C(LC)L.$$
Or, la matrice $CL$ appartient à $M_1(\mathbb K)$ ; c'est en particulier une matrice scalaire, de la forme $\lambda I_1$. On a alors, en utilisant la dernière pastille de la remarque précédente :
$$A^2=\lambda(CL)=\lambda A.$$

**Point méthode.** Pour $A\in M_{n,p}(\mathbb K)$, on sait exprimer rapidement le produit de $A$ par une matrice diagonale. En effet, si $C_1,\dots,C_p$ désignent les colonnes de $A$, et $L_1,\dots,L_n$ ses lignes, alors : (marge : Exo 19.5)
- les colonnes de la matrice $A\,\mathrm{Diag}(\lambda_1,\dots,\lambda_p)$ sont $\lambda_1C_1,\dots,\lambda_pC_p$ ;
- les lignes de la matrice $\mathrm{Diag}(\lambda_1,\dots,\lambda_n)\,A$ sont $\lambda_1L_1,\dots,\lambda_nL_n$.

**Ex. 20.** On retrouve ainsi l'effet de la multiplication d'une matrice par une matrice de dilatation.

**Proposition 15.** Deux matrices diagonales commutent. Plus précisément, si $A=\mathrm{Diag}(\lambda_1,\dots,\lambda_n)$ et $B=\mathrm{Diag}(\mu_1,\dots,\mu_n)$, alors on a $AB=BA=\mathrm{Diag}(\lambda_1\mu_1,\dots,\lambda_n\mu_n)$.

**Démonstration.** C'est immédiat, en écrivant le produit matriciel. $\square$

**Définition 14.** Soit $A=(a_{i,j})_{1\le i,j\le n}\in M_n(\mathbb K)$. La matrice $A$ est dite :
- **triangulaire supérieure** si : $\forall(i,j)\in[\![1,n]\!]^2\quad i>j\implies a_{i,j}=0$ ;
- **triangulaire inférieure** si : $\forall(i,j)\in[\![1,n]\!]^2\quad i<j\implies a_{i,j}=0$.

**Notation.** Dans $M_n(\mathbb K)$, on note $T_n^+(\mathbb K)$ l'ensemble des matrices triangulaires supérieures, et $T_n^-(\mathbb K)$ l'ensemble des matrices triangulaires inférieures.

**Remarques**
- Une matrice carrée est dite triangulaire si elle est triangulaire supérieure ou triangulaire inférieure.
- Une matrice est triangulaire inférieure si, et seulement si, sa transposée est triangulaire supérieure, et réciproquement.
- On a $T_n^+(\mathbb K)\cap T_n^-(\mathbb K)=D_n(\mathbb K)$.
- On voit facilement que les ensembles $T_n^+(\mathbb K)$ et $T_n^-(\mathbb K)$ contiennent la matrice nulle et sont stables par combinaison linéaire : il sera dit au chapitre 21 que ce sont des sous-espaces vectoriels de $M_n(\mathbb K)$.

## L5 p. 18
**Proposition 16.** Les ensembles $T_n^+(\mathbb K)$ et $T_n^-(\mathbb K)$ sont stables par produit. (Démonstration page 690)

**Remarque.** Si $A$ et $B$ sont deux matrices triangulaires supérieures (ou deux matrices triangulaires inférieures), alors, en calculant le produit matriciel, on voit que la diagonale du produit $AB$ est le produit terme à terme des deux diagonales :
$$\forall i\in[\![1,n]\!]\quad[AB]_{i,i}=[A]_{i,i}[B]_{i,i}.$$

**Définition 15.** Une matrice $A=(a_{i,j})_{1\le i,j\le n}\in M_n(\mathbb K)$ est dite :
- **symétrique** si $A^T=A$, c'est-à-dire : $\forall(i,j)\in[\![1,n]\!]^2\quad a_{i,j}=a_{j,i}$ ;
- **antisymétrique** si $A^T=-A$, c'est-à-dire : $\forall(i,j)\in[\![1,n]\!]^2\quad a_{i,j}=-a_{j,i}$.

On note $S_n(\mathbb K)$ l'ensemble des matrices symétriques, et $A_n(\mathbb K)$ l'ensemble des matrices antisymétriques.

**Remarques**
- Les coefficients diagonaux d'une matrice antisymétrique sont nuls.
- On a $S_n(\mathbb K)\cap A_n(\mathbb K)=\{0\}$.

**Ex. 21.** Montrons que toute matrice $M\in M_n(\mathbb K)$ s'écrit de manière unique comme somme d'une matrice symétrique et d'une matrice antisymétrique. Soit $M\in M_n(\mathbb K)$. Procédons par analyse-synthèse.
- Supposons que $M$ s'écrive $M=S+A$ avec $(S,A)\in S_n(\mathbb K)\times A_n(\mathbb K)$. En transposant, on a $M^T=S^T+A^T=S-A$, ce qui donne :
$$S=\frac{M+M^T}{2}\quad\text{et}\quad A=\frac{M-M^T}{2}\cdot$$
Cela assure l'unicité.
- Réciproquement, il est immédiat de vérifier que le couple de matrices $(S,A)$ défini précédemment convient : $S$ est symétrique, $A$ est antisymétrique, et leur somme vaut $M$.

## L5 p. 28
- Soit $(i,j)\in[\![1,n]\!]^2$ tel que $i\ne j$. On a :
$$\begin{aligned}P_{i,j}A&=(I_n-E_{i,i}-E_{j,j}+E_{i,j}+E_{j,i})A\\&=A-E_{i,i}A-E_{j,j}A+E_{i,j}A+E_{j,i}A.\end{aligned}$$
  - Pour $k\in[\![1,n]\!]\setminus\{i,j\}$, les $k$-ièmes lignes des matrices $E_{i,i}A$, $E_{j,j}A$, $E_{i,j}A$ et $E_{j,i}A$ sont nulles ; par conséquent, la $k$-ième ligne de $P_{i,j}A$ vaut $L_k$ ;
  - les $i$-èmes lignes des matrices $E_{j,j}A$ et $E_{j,i}A$ sont nulles, tandis que les $i$-èmes lignes de $E_{i,i}A$ et $E_{i,j}A$ et valent respectivement $L_i$ et $L_j$ ; par conséquent, la $i$-ème ligne de $P_{i,j}A$ vaut $L_i-L_i+L_j$, *i.e.* $L_j$ ;
  - par un raisonnement analogue, la $j$-ème ligne de $P_{i,j}A$ vaut $L_j-L_j+L_i$, *i.e.* $L_i$.

  Ainsi, la matrice $P_{i,j}A$ est bien obtenue à partir de $A$ par l'échange $L_i\leftrightarrow L_j$.

**Proposition 12.** Soit $(S)$ un système linéaire et $(\widetilde S)$ un système obtenu à partir de $(S)$ par une opération élémentaire sur les lignes. Montrons que $(S)$ et $(\widetilde S)$ ont les mêmes solutions.
- C'est évident si l'opération réalisée est un échange de deux lignes.
- Supposons que l'opération réalisée soit une transvection : $L_i\leftarrow L_i+\lambda L_j$ ($\lambda\in\mathbb K$ et $i\ne j$).
  - Montrons que toute solution $(x_1,\dots,x_p)$ de $(S)$ est aussi solution de $(\widetilde S)$. Toutes les équations de $(\widetilde S)$ sauf éventuellement la $i$-ème sont vérifiées (car ce sont les mêmes que celles de $(S)$). Quant à la $i$-ème équation de $(\widetilde S)$, elle est également vérifiée car :
$$\underbrace{a_{i,1}x_1+\dots+a_{i,p}x_p}_{=b_i}+\lambda\underbrace{(a_{j,1}x_1+\dots+a_{j,p}x_p)}_{=b_j}=b_i+\lambda b_j.$$
  - Réciproquement, le point précédent nous donne que toute solution de $(\widetilde S)$ est également solution de $(S)$, car on passe de $(\widetilde S)$ à $(S)$ en appliquant la transvection $L_i\leftarrow L_i-\lambda L_j$.
- Le cas où l'opération est une dilatation : $L_i\leftarrow\mu L_i$ (avec $\mu\ne0$) se traite de la même manière que le cas précédent (l'opération permettant de passer de $(\widetilde S)$ à $(S)$ étant alors la dilatation $L_i\leftarrow\dfrac1\mu L_i$).

**Proposition 16**
- Soit $(A,B)\in T_n^+(\mathbb K)^2$. En notant $a_{i,j}$ et $b_{i,j}$ les coefficients des matrices $A$ et $B$, on a, pour $1\le k<i\le n$ :
$$[AB]_{i,k}=\sum_{j=1}^{n}a_{i,j}\,b_{j,k}.\qquad(*)$$
Soit $j\in[\![1,n]\!]$ :
  - si $j>k$, alors $b_{j,k}=0$ car $B$ est triangulaire supérieure ;
  - si $j\le k$, alors $j<i$ (puisque $k<i$) et donc $a_{i,j}=0$ car $A$ est triangulaire supérieure.

  Donc tous les termes intervenant dans la somme de la relation $(*)$ sont nuls, et l'on en déduit que $[AB]_{i,k}$ est nul. Par suite, $AB$ est une matrice triangulaire supérieure.
  On peut de plus remarquer que, pour tout $i\in[\![1,n]\!]$ : $[AB]_{i,i}=a_{i,i}\,b_{i,i}$.
- Si $(A,B)\in T_n^-(\mathbb K)^2$, alors la relation $AB=\big((AB)^T\big)^T=(B^TA^T)^T$ donne, d'après le point précédent, que $AB$ est la transposée d'une matrice triangulaire supérieure, donc est triangulaire inférieure.
