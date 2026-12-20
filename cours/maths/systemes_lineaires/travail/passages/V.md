# Partie V : lignes du tableau

| R26 | Mini-exercices de la partie 1 (droites, Cramer, inverse, paramètre t) | exemple | L3:p4 | V.B | garder L3, Annexe B ; sans correction (à signaler) | |
| R61 | Système de Cramer : n équations, n inconnues, unique solution | définition | L2:p3 | V.A | garder L2 ; voir décision D4 (définition du programme par A inversible) | |
| R62 | (S) de Cramer ⟺ (S) équivalent à un système triangulaire à coefficients diagonaux non nuls | proposition | L2:p3 | V.A | garder L2 ; aucune preuve | |
| R63 | (S) de Cramer ⟺ (S_0) possède une unique solution | théorème | L2:p3 | V.A | garder L2 ; aucune preuve | |
| R64 | Formules de Cramer pour 2 équations à 2 inconnues (si ad − bc ≠ 0) | théorème | L3:p3 | V.B | HP (formules de Cramer hors programme PTSI) ; énoncé à compléter (cadre, unicité) | |
| R65 | Exemple 2 : système tx − 2y = 1, 3x + ty = 1 par Cramer | exemple | L3:p3 | V.B | garder L3, Annexe B | |
| R66 | Écriture matricielle d'un système 2 × 2 et résolution par X = A⁻¹B (formule de l'inverse d'une matrice 2 × 2) | propriété | L3:p3-4 | V.B | HP (formule de l'inverse 2 × 2 absente du programme, comatrice hors programme) ; renommer Y → B | |
| R67 | Exemple 3 : système x + y = 1, x + t²y = t par inversion, discussion sur t | exemple | L3:p4 | V.B | garder L3, Annexe B | |

# Passages sources

## L2 p. 3
#### Résolution d'un système linéaire : cas général

Le cas particulier des systèmes échelonnés est le plus important. En effet :

> **Théorème 5.4.— Algorithme du pivot de Gauss —.** Tout système de $n$ équations linéaires à $p$ inconnues est équivalent à un système échelonné.

> **Proposition 5.5.—** Tout système de $n$ équations linéaires à $p$ inconnues possède
> - **ou bien** une infinité de solutions ;
> - **ou bien** aucune solution ;
> - **ou bien** une unique solution.

#### Structure de l'ensemble des solutions d'un système linéaire

> **Proposition 5.6.— Structure de $\mathcal{S}_o$ —.** Soit $(S)$ un système de $n$ équations linéaires à $p$ inconnues. On note $\mathcal{S}_o$ l'ensemble des solutions du système homogène associé.
> - $(0,\dots,0)$ appartient à $\mathcal{S}_o$.
> - $\forall x=(x_1,\dots,x_p)\in\mathcal{S}_o,\ \forall y=(y_1,\dots,y_p)\in\mathcal{S}_o,\ x+y=(x_1+y_1,\dots,x_p+y_p)\in\mathcal{S}_o$.
> - $\forall x=(x_1,\dots,x_p)\in\mathcal{S}_o,\ \forall\lambda\in\mathbb{K},\ \lambda\cdot x=(\lambda x_1,\dots,\lambda x_p)\in\mathcal{S}_o$

> **Proposition 5.7.— Structure de $\mathcal{S}$ —.** Soit $(S)$ un système compatible de $n$ équations linéaires à $p$ inconnues. Soit $x^\circ=(x_1^\circ,\dots,x_p^\circ)\in\mathbb{K}^p$ une solution particulière de $(S)$. Notons $\mathcal{S}$ et $\mathcal{S}_o$ les ensembles des solutions de $(S)$ et du système homogène associé $(S_o)$. Alors
> $$\boxed{\forall x\in\mathbb{K}^p,\quad x\in\mathcal{S}\iff x-x^\circ\in\mathcal{S}_o}$$
> soit en d'autres termes $\mathcal{S}=x^\circ+\mathcal{S}_o$.

### Systèmes de Cramer

**Définition :** Un système de $n$ équations linéaires à $n$ inconnues possédant une unique solution est appelé un **système de Cramer**.

> **Proposition 5.8.—** Soit $(S)$ un système de $n$ équations à $n$ inconnues.
> $$(S)\text{ est de Cramer si et seulement si }(S)\text{ est équivalent à un système triangulaire à coefficients diagonaux tous non nuls.}$$

> **Théorème 5.9.—** Soit $(S)$ un système de $n$ équations linéaires à $n$ inconnues. Les assertions suivantes sont équivalentes :
> - $(S)$ possède une unique solution, c'est-à-dire $(S)$ est de Cramer.
> - $(S_o)$ possède une unique solution.

## L3 p. 3
SYSTÈMES LINÉAIRES                                                  1. INTRODUCTION AUX SYSTÈMES D’ÉQUATIONS LINÉAIRES       3

2. Pour le système { 2x + 3y − 4z = 7 ; 4x + 6y − 8z = 14 }, les deux équations définissent le même plan ! Le système est donc
   équivalent à une seule équation : 2x + 3y − 4z = 7. Si on réécrit cette équation sous la forme z = (1/2)x + (3/4)y − 7/4,
   alors on peut décrire l’ensemble des solutions sous la forme : S = { (x, y, (1/2)x + (3/4)y − 7/4) | x, y ∈ R }.

3. Soit le système { 7x + 2y − 2z = 1 ; 2x + 3y + 2z = 1 }. Par substitution :
   { 7x + 2y − 2z = 1 ; 2x + 3y + 2z = 1 }  ⇐⇒  { z = (7/2)x + y − 1/2 ; 2x + 3y + 2((7/2)x + y − 1/2) = 1 }
   ⇐⇒  { z = (7/2)x + y − 1/2 ; 9x + 5y = 2 }  ⇐⇒  { z = (7/2)x + y − 1/2 ; y = −(9/5)x + 2/5 }
   ⇐⇒  { z = (17/10)x − 1/10 ; y = −(9/5)x + 2/5 }
   Pour décrire l’ensemble des solutions, on peut choisir x comme paramètre :
        S = { (x, −(9/5)x + 2/5, (17/10)x − 1/10) | x ∈ R }.
   Géométriquement : nous avons trouvé une équation paramétrique de la droite définie par l’intersection de deux
   plans.
Du point de vue du nombre de solutions, nous constatons qu’il n’y a que deux possibilités, à savoir aucune solution ou
une infinité de solutions. Mais les deux derniers cas ci-dessus sont néanmoins très différents géométriquement et il
semblerait que dans le second cas (plans confondus), l’infinité de solutions soit plus grande que dans le troisième cas.
Les chapitres suivants nous permettront de rendre rigoureuse cette impression.
Si on considère trois plans dans l’espace, une autre possibilité apparaît : il se peut que les trois plans s’intersectent en
un seul point.


1.4. Résolution par la méthode de Cramer
On note |a b; c d| = ad − bc le déterminant. On considère le cas d’un système de 2 équations à 2 inconnues :
        { ax + by = e ; cx + dy = f }
Si ad − bc ≠ 0, on trouve une unique solution dont les coordonnées (x, y) sont :
        x = |e b; f d| / |a b; c d|        y = |a e; c f| / |a b; c d|
Notez que le dénominateur égale le déterminant pour les deux coordonnées et est donc non nul. Pour le numérateur
de la première coordonnée x, on remplace la première colonne par le second membre ; pour la seconde coordonnée
y, on remplace la seconde colonne par le second membre.
Exemple 2.
Résolvons le système { tx − 2y = 1 ; 3x + ty = 1 } suivant la valeur du paramètre t ∈ R.
Le déterminant associé au système est |t −2; 3 t| = t² + 6 et ne s’annule jamais. Il existe donc une unique solution (x, y)
et elle vérifie :
        x = |1 −2; 1 t| / (t² + 6) = (t + 2)/(t² + 6),        y = |t 1; 3 1| / (t² + 6) = (t − 3)/(t² + 6).
Pour chaque t, l’ensemble des solutions est S = { ((t + 2)/(t² + 6), (t − 3)/(t² + 6)) }.


1.5. Résolution par inversion de matrice
En termes matriciels, le système linéaire
        { ax + by = e ; cx + dy = f }

## L3 p. 4
SYSTÈMES LINÉAIRES                                                                     2. THÉORIE DES SYSTÈMES LINÉAIRES     4

est équivalent à
        AX = Y     où  A = (a b; c d),  X = (x; y),  Y = (e; f).
Si le déterminant de la matrice A est non nul, c’est-à-dire si ad − bc ≠ 0, alors la matrice A est inversible et
        A⁻¹ = 1/(ad − bc) · (d −b; −c a)
et l’unique solution X = (x; y) du système est donnée par
        X = A⁻¹ Y.

Exemple 3.
Résolvons le système { x + y = 1 ; x + t²y = t } suivant la valeur du paramètre t ∈ R.
Le déterminant du système est |1 1; 1 t²| = t² − 1.
Premier cas. t ≠ +1 et t ≠ −1. Alors t² − 1 ≠ 0. La matrice A = (1 1; 1 t²) est inversible d’inverse A⁻¹ = 1/(t² − 1) · (t² −1; −1 1). Et
la solution X = (x; y) est
        X = A⁻¹Y = 1/(t² − 1) · (t² −1; −1 1)(1; t) = 1/(t² − 1) · (t² − t; t − 1) = (t/(t + 1); 1/(t + 1)).
Pour chaque t ≠ ±1, l’ensemble des solutions est S = { (t/(t + 1), 1/(t + 1)) }.
Deuxième cas. t = +1. Le système s’écrit alors : { x + y = 1 ; x + y = 1 } et les deux équations sont identiques. Il y a une
infinité de solutions : S = { (x, 1 − x) | x ∈ R }.
Troisième cas. t = −1. Le système s’écrit alors : { x + y = 1 ; x + y = −1 }, les deux équations sont clairement incompatibles
et donc S = ∅.
  Mini-exercices.
   1. Tracer les droites d’équations { x − 2y = −1 ; −x + 3y = 3 } et résoudre le système linéaire de trois façons différentes :
      substitution, méthode de Cramer, inverse d’une matrice. Idem avec { 2x − y = 4 ; 3x + 3y = −5 }.
   2. Résoudre suivant la valeur du paramètre t ∈ R : { 4x − 3y = t ; 2x − y = t² }.
   3. Discuter et résoudre suivant la valeur du paramètre t ∈ R : { tx − y = 1 ; x + (t − 2)y = −1 }. Idem avec
      { (t − 1)x + y = 1 ; 2x + ty = −1 }.



2. Théorie des systèmes linéaires

2.1. Définitions

   Définition 1.
   On appelle équation linéaire dans les variables (ou inconnues) x 1 , . . . , x p toute relation de la forme
                                                      a1 x 1 + · · · + a p x p = b,                                        (1)
   où a1 , . . . , a p et b sont des nombres réels donnés.

Remarque.
 • Il importe d’insister ici sur le fait que ces équations linéaires sont implicites, c’est-à-dire qu’elles décrivent des
   relations entre les variables, mais ne donnent pas directement les valeurs que peuvent prendre les variables.
 • Résoudre une équation signifie donc la rendre explicite, c’est-à-dire rendre plus apparentes les valeurs que les
   variables peuvent prendre.
