## Programme PTSI (lignes 1380-1391)

```
Espaces vectoriels et applications linéaires
Les objectifs de cette section sont les suivants :
   – acquérir les notions de base relatives aux espaces vectoriels et à l’indépendance linéaire ;
   – reconnaître les problèmes linéaires et les traduire à l’aide des notions d’espace vectoriel et d’application linéaire ;
   – définir la notion de dimension, qui décrit le nombre de degrés de liberté d’un problème linéaire ; on insistera sur les
      méthodes de calcul de dimension et on fera apparaître que ces méthodes reposent sur deux types de représentation :
      paramétrisation linéaire d’un sous-espace, description d’un sous-espace par équations linéaires.
En petite dimension, l’intuition géométrique permet d’interpréter les notions de l’algèbre linéaire, ce qui facilite leur
extension au cas général : on en tirera parti par de nombreuses figures.
K désigne R ou C. Tout développement théorique sur les espaces de dimension infinie est hors programme.
```

## Programme PTSI (lignes 1440-1483)

```
B - Espaces de dimension finie

                              C ONTENUS                                                    C APACITÉS & COMMENTAIRES

a) Existence de bases

Un espace vectoriel est dit de dimension finie s’il possède
une famille génératrice finie.
Si (x i )1…i …n engendre© E et si     ™ (x i )i 2I est libre pour une   Existence de bases en dimension finie.
certaine
               ™   I de  1, . . . , n  , alors il existe une partie J   Théorèmes de la base extraite (de toute famille généra-
de 1, . . . , n contenant I pour laquelle (x j ) j 2J est une           trice on peut extraire une base), de la base incomplète
base de E .                                                             (toute famille libre peut être complétée en une base).

b) Dimension d’un espace de dimension finie

Dans un espace engendré par n vecteurs, toute famille
de n + 1 vecteurs est liée.
Dimension d’un espace de dimension finie.                               Dimension de Kn , de Kn [X ], de Mn,p (K).
                                                                        Dimension de l’espace des solutions d’une équation dif-
                                                                        férentielle linéaire homogène d’ordre 1, de l’espace des
                                                                        solutions d’une équation différentielle linéaire homogène
                                                                        d’ordre 2 à coefficients constants, de l’espace des suites
                                                                        vérifiant une relation de récurrence linéaire homogène
                                                                        d’ordre 2 à coefficients constants.
Dans un espace de dimension n, caractérisation des
bases comme familles libres ou génératrices de n vec-
teurs.
Rang d’une famille finie de vecteurs.                                   Notation rg(x 1 , . . . , x n ).

c) Sous-espaces et dimension

Dimension d’un sous-espace d’un espace de dimension
finie, cas d’égalité.
Dimension d’une somme de deux sous-espaces : formule
de Grassmann.
Tout sous-espace d’un espace de dimension finie possède
un supplémentaire. Caractérisation dimensionnelle des
couples de sous-espaces supplémentaires.
Base adaptée à un sous-espace, à une décomposition en
somme directe de deux sous-espaces.
```

## Programme PTSI (lignes 1522-1547)

```
c) Détermination d’une application linéaire lorsque E est de dimension finie

Si (e i )i 2I est une base de E et ( f i )i 2I une famille de            Caractérisation de l’injectivité, de la surjectivité, de la
vecteurs de F , alors il existe une unique application                   bijectivité de u.
u 2 L (E , F ) telle que, pour tout i 2 I , u(e i ) = f i .
Espaces vectoriels isomorphes, caractérisation par la di-
mension.
Pour une application linéaire entre deux espaces de
même dimension finie, équivalence entre injectivité, sur-
jectivité et bijectivité.
Un endomorphisme d’un espace de dimension finie in-
versible à gauche ou à droite est inversible.
Dimension de L (E , F ) si E et F sont de dimension finie.               La démonstration peut être traitée plus tard, à l’aide de la
                                                                         dimension de Mn,p (K).
Si E 1 et E 2 sont des sous-espaces de E tels que E = E 1 © E 2 ,
si u 1 2 L (E 1 , F ), u 2 2 L (E 2 , F ), il existe une unique appli-
cation u 2 L (E , F ) coïncidant avec u 1 sur E 1 et avec u 2
sur E 2 .

d) Théorème du rang

Forme géométrique du théorème du rang : si u 2 L (E , F )
et si S est un supplémentaire de Ker u dans E , alors u
induit un isomorphisme de S sur Im u.
Théorème du rang : si E est de dimension finie n et
u 2 L (E , F ), alors n = dim Ker u + rg(u).
```

## Programme PT (lignes 281-287)

```
Produit d’un nombre fini d’espaces vectoriels. Dimension
dans le cas où ces espaces sont de dimension finie.
Somme d’un nombre fini de sous-espaces vectoriels.
Somme directe.                                                     Caractérisation par l’unicité de la décomposition du vec-
En dimension finie, base adaptée à une décomposition               teur nul. Pour la somme de plus de trois sous-espaces,
en somme directe. Dimension d’une somme directe.                   toute autre caractérisation est hors programme.
```

## Programme PT (lignes 303-312)

```
d) Hyperplans en dimension finie

Hyperplan d’un espace vectoriel de dimension finie, dé-
fini comme sous-espace admettant une droite comme
supplémentaire.
Équations d’un hyperplan.
Si E est de dimension n, l’intersection de p hyperplans            Système d’équations d’un sous-espace vectoriel.
est de dimension au moins n ° p. Réciproquement, tout              Interprétation géométrique de l’ensemble des solutions
sous-espace de E de dimension n ° p est l’intersection             d’un système d’équations linéaires.
de p hyperplans.
```

# Autres mentions

## Programme PTSI (lignes 1496-1510)

```
Application linéaire.
Opérations sur les applications linéaires : combinaison                  Espace vectoriel L (E , F ) des applications linéaires de E
linéaire, composition. Isomorphisme, réciproque.                         dans F .
                                                                         Bilinéarité de la composition.
Image directe et image réciproque d’un sous-espace par
une application linéaire.
Image d’une application linéaire.                                        Notation Im u.
Noyau d’une application linéaire.                                        Notation Ker u. Caractérisation de l’injectivité.
Si (x i )i 2I est une famille finie génératrice de E et
si u 2 L (E , F ), alors Im u = Vect (u(x i ))i 2I .
Application linéaire de rang fini.                                       Notation rg(u).
Le rang de v ± u est majoré par min(rg(u), rg(v)). Inva-
riance du rang par composition par un isomorphisme.

b) Endomorphismes
```

## Programme PTSI (lignes 1582-1583)

```
Isomorphisme de L (E , F ) sur Mn,p (K) induit par le choix        Application au calcul de la dimension de L (E , F ).
d’un couple de bases.
```

## Programme PTSI (lignes 1628-1633)

```
d) Systèmes linéaires

Interprétation de l’ensemble des solutions d’un système
homogène comme noyau d’une matrice. Rang d’un tel
système, dimension de l’espace des solutions.
Le système AX = B est compatible si et seulement si B
```
