# Partie II : lignes du tableau

| R27 | Un système linéaire admet soit aucune solution, soit une unique solution, soit une infinité de solutions | théorème | L2:p3,L3:p6 | II.A | fusion (L2 Prop. 5.5 = L3 Th. 1) ; aucune preuve dans les sources | |
| R28 | Remarque : deux solutions distinctes ⟹ une infinité de solutions | remarque | L3:p6 | II.A | garder L3 | |
| R29 | Mini-exercices de la partie 2 (systèmes à construire, systèmes à résoudre, homogène à solution non nulle) | exemple | L3:p6 | II.A | garder L3, Annexe B ; sans correction (à signaler) | |
| R30 | Structure de 𝒮_0 : contient (0, …, 0), stable par somme et par multiplication par un scalaire | proposition | L2:p3 | II.B | garder L2 | |
| R31 | Structure de 𝒮 : si (S) est compatible et X_0 une solution particulière, 𝒮 = X_0 + 𝒮_0 (X ∈ 𝒮 ⟺ X − X_0 ∈ 𝒮_0) | proposition | L1:p12,L2:p3 | II.C | mixte (hypothèse « compatible » de L2, écriture matricielle de L1, équivalence explicite de L2) ; version du programme | |
| R32 | Preuve de la structure de 𝒮 | preuve | L1:p12 | II.C | garder L1, Annexe A ; ERREUR E1 (M_{n,1}(𝕂) au lieu de M_{p,1}(𝕂)) ; renommer X_1 → X_0, H → Y | |

# Passages sources

## L1 p. 12
Chapitre 19. Calcul matriciel et systèmes linéaires

                                                                 p
                                                                 Σ
 • En notant C1 , . . . , Cp les colonnes de A, on a AX =              xj Cj . Ainsi :
                                                                 j=1

                                                                                 p
                                                                                 Σ
      ∗ la p–liste (x1 , . . . , xp ) est solution de (S) si, et seulement si,         xj Cj = B ;
                                                                                 j=1

      ∗ le système (S) est compatible si, et seulement si, B s’écrit comme combinaison
        linéaire des colonnes de A.

3     Structure de l’ensemble des solutions

Proposition 11
  Considérons un système linéaire :
                                        (S) : AX = B.
    En notant S et S0 les ensembles des solutions des systèmes (S) et (S0 ) respecti-
    vement, alors, si X1 est une solution de (S), on a :
                    {                 }
              S = X1 + H | H ∈ S0        que l’on note aussi S = X1 + S0 .


Démonstration.         Il s’agit de prouver que si X1 ∈ Mn,1 (IK) est une solution particulière
de (S) , alors, pour tout X ∈ Mn,1 (IK) , X est solution de (S) si, et seulement si, X − X1 est
solution du système homogène (S0 ) associé à (S) . Pour X ∈ Mn,1 (IK) , on a :

             X solution de (S) ⇐⇒ AX = B
                                ⇐⇒ AX = AX1
                               ⇐⇒ A(X − X1 ) = 0 ⇐⇒ X − X1 solution de (S0 ).



4     Algorithme du pivot de Gauss
La méthode du pivot de Gauss a déjà été introduite et mise en œuvre sur des
exemples de petits systèmes linéaires dans le chapitre 4 (page 113 et suivantes). Sans
donner d’exemples concrets supplémentaires, nous présentons ici la méthode en toute
généralité, pour des systèmes de taille (n, p). Le principe est, par opérations élé-
mentaires sur les lignes, de transformer le système (S) en un système plus simple à
résoudre.
Commençons par énoncer le résultat qui valide la démarche d’eﬀectuer des opérations
élémentaires sur les lignes pour résoudre un système linéaire :

Proposition 12
  Toute opération élémentaire sur les lignes d’un système linéaire le transforme en un
  système linéaire qui lui est équivalent.
                                                                         Démonstration page 690



674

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

## L3 p. 6
SYSTÈMES LINÉAIRES                                                       3. RÉSOLUTION PAR LA MÉTHODE DU PIVOT DE GAUSS          6


2.2. Différents types de systèmes
Voici un résultat théorique important pour les systèmes linéaires.
   Théorème 1.
   Un système d’équations linéaires n’a soit aucune solution, soit une seule solution, soit une infinité de solutions.

En particulier, si vous trouvez 2 solutions différentes à un système linéaire, alors c’est que vous pouvez en trouver une
infinité ! Un système linéaire qui n’a aucune solution est dit incompatible. La preuve de ce théorème sera vue dans un
chapitre ultérieur (« Matrices »).


2.3. Systèmes homogènes
Un cas particulier important est celui des systèmes homogènes, pour lesquels b1 = b2 = · · · = bn = 0, c’est-à-dire
dont le second membre est nul. De tels systèmes sont toujours compatibles car ils admettent toujours la solution
s1 = s2 = · · · = s p = 0. Cette solution est appelée solution triviale. Géométriquement, dans le cas 2 × 2, un système
homogène correspond à deux droites qui passent par l’origine, (0, 0) étant donc toujours solution.
  Mini-exercices.
  1. Écrire un système linéaire de 4 équations et 3 inconnues qui n’a aucune solution. Idem avec une infinité de
     solution. Idem avec une solution unique.
  2. Résoudre le système à n équations et n inconnues dont les équations sont (L i ) : x i − x i+1 = 1 pour i = 1, . . . , n − 1
     et (L n ) : x n = 1.
  3. Résoudre les systèmes suivants :
     (a) { x1 + 2x2 + 3x3 + 4x4 = 0 ; x2 + 2x3 + 3x4 = 9 ; x3 + 2x4 = 0 }
     (b) { x1 + 2x2 + 3x3 = 1 ; x1 + x2 + x3 = 2 ; x1 − x2 + x3 = 3 }
     (c) { x1 + x2 = 1 ; x2 + x3 = 2 ; x3 + x4 = 3 ; x1 + 2x2 + 2x3 + x4 = 0 }

  4. Montrer que si un système linéaire homogène a une solution (x 1 , . . . , x p ) ≠ (0, . . . , 0), alors il admet une infinité
     de solutions.



3. Résolution par la méthode du pivot de Gauss

3.1. Systèmes échelonnés

   Définition 5.
   Un système est échelonné si :
    • le nombre de coefficients nuls commençant une ligne croît strictement ligne après ligne.
   Il est échelonné réduit si en plus :
    • le premier coefficient non nul d’une ligne vaut 1 ;
    • et c’est le seul élément non nul de sa colonne.

Exemple 6.
 • { 2x1 + 3x2 + 2x3 − x4 = 5 ; −x2 − 2x3 = 4 ; 3x4 = 1 } est échelonné (mais pas réduit).
 • { 2x1 + 3x2 + 2x3 − x4 = 5 ; −2x3 = 4 ; x3 + x4 = 1 } n’est pas échelonné (la dernière ligne commence avec la même variable
   que la ligne au-dessus).
Il se trouve que les systèmes linéaires sous une forme échelonnée réduite sont particulièrement simples à résoudre.
